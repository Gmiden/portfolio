import { createArticle } from '../models/article.model'
import { createCertification } from '../models/certification.model'
import { createExperience } from '../models/experience.model'
import { createProfile } from '../models/profile.model'
import { createProject } from '../models/project.model'

export function mapProjects(data) {
    return Array.isArray(data) ? data.map(createProject) : []
}

export function mapExperiences(data) {
    return Array.isArray(data) ? data.map(createExperience) : []
}

export function mapCertifications(data) {
    return Array.isArray(data) ? data.map(createCertification) : []
}

export function mapArticles(data) {
    return Array.isArray(data) ? data.map(createArticle) : []
}

export function mapProfile(data) {
    return createProfile(data)
}