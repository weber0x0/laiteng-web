'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SignJWT, jwtVerify, type JWTPayload } from 'jose';

// Security: Require credentials from environment
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET || process.env.SANITY_API_TOKEN; // Fallback to existing secret

if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
    console.error('CRITICAL: ADMIN_USERNAME and ADMIN_PASSWORD environment variables are required');
}

const SESSION_COOKIE_NAME = 'admin_session';
const SESSION_MAX_AGE = 30 * 24 * 60 * 60; // 30 days in seconds

// Encode secret for jose
function getSecretKey() {
    const secret = JWT_SECRET || 'fallback-secret-change-in-production';
    return new TextEncoder().encode(secret);
}

interface SessionPayload extends JWTPayload {
    username: string;
    role: 'admin';
}

/**
 * 登录验证 - 使用 JWT 签名
 */
export async function login(username: string, password: string): Promise<{
    success: boolean;
    error?: string;
}> {
    try {
        // Security: Fail if credentials not configured
        if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
            console.error('Login attempt without configured credentials');
            return {
                success: false,
                error: '系统未配置管理员凭据',
            };
        }

        // 验证用户名密码
        if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
            return {
                success: false,
                error: '用户名或密码错误',
            };
        }

        // 生成 JWT Token (签名 + 过期时间)
        const token = await new SignJWT({ username, role: 'admin' } as SessionPayload)
            .setProtectedHeader({ alg: 'HS256' })
            .setIssuedAt()
            .setExpirationTime('30d')
            .sign(getSecretKey());

        // 设置 Cookie
        const cookieStore = await cookies();
        cookieStore.set(SESSION_COOKIE_NAME, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: SESSION_MAX_AGE,
            path: '/',
        });

        return { success: true };
    } catch (error) {
        console.error('Login error:', error);
        return {
            success: false,
            error: '登录失败，请重试',
        };
    }
}

/**
 * 登出
 */
export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE_NAME);
    redirect('/login');
}

/**
 * 检查是否已登录 + 验证 JWT 签名
 */
export async function getSession(): Promise<{
    isAuthenticated: boolean;
    user?: { username: string; role: string };
}> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

        if (!token) {
            return { isAuthenticated: false };
        }

        // Verify JWT signature and expiration
        const { payload } = await jwtVerify(token, getSecretKey());
        const session = payload as SessionPayload;

        return {
            isAuthenticated: true,
            user: { username: session.username, role: session.role },
        };
    } catch (error) {
        // Token invalid or expired
        return { isAuthenticated: false };
    }
}

/**
 * 验证 Session（供 Middleware 使用）
 */
export async function verifySession(cookieHeader: string | null): Promise<boolean> {
    if (!cookieHeader) return false;

    try {
        // 解析 Cookie
        const cookieParts = cookieHeader.split(';').map(c => c.trim());
        const sessionCookie = cookieParts.find(c => c.startsWith(`${SESSION_COOKIE_NAME}=`));

        if (!sessionCookie) return false;

        const token = sessionCookie.split('=')[1];
        if (!token) return false;

        // Verify JWT
        await jwtVerify(token, getSecretKey());
        return true;
    } catch {
        return false;
    }
}

/**
 * 权限验证辅助函数 - 供 Server Actions 使用
 */
export async function requireAuth(): Promise<{ username: string; role: string }> {
    const session = await getSession();
    if (!session.isAuthenticated || !session.user) {
        throw new Error('未授权访问');
    }
    return session.user;
}

