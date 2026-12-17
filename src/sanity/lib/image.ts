import createImageUrlBuilder from '@sanity/image-url'
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

import { dataset, projectId } from '../env'

let builderInstance: ReturnType<typeof createImageUrlBuilder> | undefined

export const urlFor = (source: SanityImageSource) => {
  builderInstance ??= createImageUrlBuilder({ projectId, dataset })
  return builderInstance.image(source)
}
