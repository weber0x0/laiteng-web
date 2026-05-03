import { type SchemaTypeDefinition } from 'sanity'

import blogPost from './blogPost'
import category from './category'
import page from './page'
import product from './product'
import settings from './settings'
import siteSettings from './siteSettings'

import homepage from './homepage'
import { contactSubmission } from './contactSubmission'
import { clinicalPage } from './clinicalPage'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [blogPost, category, page, product, settings, siteSettings, homepage, contactSubmission, clinicalPage],
}

