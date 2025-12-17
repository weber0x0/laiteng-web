import { dataset, projectId } from '../env'

import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

const imageBuilder = createImageUrlBuilder({
    projectId: projectId || '',
    dataset: dataset || '',
})

export const urlFor = (source: SanityImageSource) => {
    return imageBuilder.image(source)
}
