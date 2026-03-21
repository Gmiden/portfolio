export function createProject(data) {
    return {
        title: data?.title ?? '',
        description: data?.description ?? '',
        tech: Array.isArray(data?.tech) ? data.tech : [],
        github: data?.github ?? '',
    }
}