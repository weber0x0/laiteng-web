'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import { useEffect, useRef } from 'react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { Button, Space, Tooltip, Dropdown, message } from 'antd';
import type { MenuProps } from 'antd';
import {
    BoldOutlined,
    ItalicOutlined,
    UnorderedListOutlined,
    OrderedListOutlined,
    LinkOutlined,
    UndoOutlined,
    RedoOutlined,
    PictureOutlined,
    UploadOutlined,
    GlobalOutlined,
} from '@ant-design/icons';
import './editor.css';

interface RichTextEditorProps {
    content: string;
    onChange: (content: string) => void;
    placeholder?: string;
}

export default function RichTextEditor({ content, onChange, placeholder }: RichTextEditorProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Link.configure({
                openOnClick: false,
            }),
            Image.configure({
                HTMLAttributes: {
                    class: 'editor-image',
                },
            }),
        ],
        content,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: 'tiptap-editor',
            },
        },
    });

    // 监听 content 属性变化，更新编辑器内容
    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content);
        }
    }, [content, editor]);

    if (!editor) {
        return null;
    }

    const addLink = () => {
        const url = window.prompt('输入链接地址:');
        if (url) {
            editor.chain().focus().setLink({ href: url }).run();
        }
    };

    const addImageFromUrl = () => {
        const url = window.prompt('输入图片地址 (URL):');
        if (url) {
            editor.chain().focus().setImage({ src: url }).run();
        }
    };

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            message.error('请选择图片文件');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            message.error('图片大小不能超过 5MB');
            return;
        }

        try {
            message.loading({ content: '上传中...', key: 'upload' });

            // Create FormData and upload to API
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('上传失败');
            }

            const data = await response.json();

            if (data.url) {
                editor.chain().focus().setImage({ src: data.url }).run();
                message.success({ content: '图片上传成功', key: 'upload' });
            } else {
                throw new Error('未获取到图片地址');
            }
        } catch (error) {
            console.error('Upload error:', error);
            message.error({ content: '图片上传失败，请重试', key: 'upload' });
        }

        // Reset input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const imageMenuItems: MenuProps['items'] = [
        {
            key: 'upload',
            label: '上传图片',
            icon: <UploadOutlined />,
            onClick: () => fileInputRef.current?.click(),
        },
        {
            key: 'url',
            label: '图片链接',
            icon: <GlobalOutlined />,
            onClick: addImageFromUrl,
        },
    ];

    return (
        <div className="rich-text-editor">
            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept="image/*"
                onChange={handleFileUpload}
            />
            <div className="editor-toolbar">
                <Space size="small">
                    <Tooltip title="加粗">
                        <Button
                            size="small"
                            type={editor.isActive('bold') ? 'primary' : 'default'}
                            icon={<BoldOutlined />}
                            onClick={() => editor.chain().focus().toggleBold().run()}
                        />
                    </Tooltip>
                    <Tooltip title="斜体">
                        <Button
                            size="small"
                            type={editor.isActive('italic') ? 'primary' : 'default'}
                            icon={<ItalicOutlined />}
                            onClick={() => editor.chain().focus().toggleItalic().run()}
                        />
                    </Tooltip>
                    <Tooltip title="无序列表">
                        <Button
                            size="small"
                            type={editor.isActive('bulletList') ? 'primary' : 'default'}
                            icon={<UnorderedListOutlined />}
                            onClick={() => editor.chain().focus().toggleBulletList().run()}
                        />
                    </Tooltip>
                    <Tooltip title="有序列表">
                        <Button
                            size="small"
                            type={editor.isActive('orderedList') ? 'primary' : 'default'}
                            icon={<OrderedListOutlined />}
                            onClick={() => editor.chain().focus().toggleOrderedList().run()}
                        />
                    </Tooltip>
                    <Tooltip title="添加链接">
                        <Button
                            size="small"
                            icon={<LinkOutlined />}
                            onClick={addLink}
                        />
                    </Tooltip>
                    <Dropdown menu={{ items: imageMenuItems }} placement="bottom">
                        <Tooltip title="插入图片">
                            <Button
                                size="small"
                                icon={<PictureOutlined />}
                            />
                        </Tooltip>
                    </Dropdown>
                    <div style={{ borderLeft: '1px solid #d9d9d9', height: 24, margin: '0 8px' }} />
                    <Tooltip title="撤销">
                        <Button
                            size="small"
                            icon={<UndoOutlined />}
                            onClick={() => editor.chain().focus().undo().run()}
                            disabled={!editor.can().undo()}
                        />
                    </Tooltip>
                    <Tooltip title="重做">
                        <Button
                            size="small"
                            icon={<RedoOutlined />}
                            onClick={() => editor.chain().focus().redo().run()}
                            disabled={!editor.can().redo()}
                        />
                    </Tooltip>
                </Space>
            </div>
            <EditorContent editor={editor} />
        </div>
    );
}

