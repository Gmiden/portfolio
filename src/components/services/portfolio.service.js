
import {
    mapArticles,
    mapCertifications,
    mapExperiences,
    mapProfile,
    mapProjects,
} from '../../mappers/portfolio.mapper'
import {articles, certifications, experiences, profile, projects} from "../../data/portfolioData.jsx";

export async function getProfile() {
    return mapProfile(profile)
}

export async function getProjects() {
    return mapProjects(projects)
}

export async function getExperiences() {
    return mapExperiences(experiences)
}

export async function getCertifications() {
    return mapCertifications(certifications)
}

export async function getArticles() {
    return mapArticles(articles)
}