export function createArticle(data) {
    return {
        title: data?.title ?? '',
        description: data?.description ?? '',
        link: data?.link ?? '',
    }
}