import bodymindShot from '../assets/projects/shots/bodymind.webp'
import mindyardShot from '../assets/projects/shots/mindyard.webp'
import yaminShot from '../assets/projects/shots/yamin.webp'
import jobHuntShot from '../assets/projects/shots/jobhunt-full.webp'
import mindyardMobile from '../assets/projects/shots/mindyard-mobile.webp'
import buddyEmberDone from '../assets/projects/shots/buddy-ember-done.webp'
import buddyPebbleWorking from '../assets/projects/shots/buddy-pebble-working.webp'

import js from '../assets/logo/js.svg'
import react from '../assets/logo/react.svg'
import nextjs from '../assets/logo/nextjs.svg'
import nodejs from '../assets/logo/nodejs.svg'
import tailwind from '../assets/logo/tailwind.svg'
import bootstrap from '../assets/logo/bootstrap.svg'
import mongodb from '../assets/logo/mongodb.svg'
import git from '../assets/logo/git.svg'
import java from '../assets/logo/java.svg'
import kotlin from '../assets/logo/kotlin.svg'
import python from '../assets/logo/python.svg'
import django from '../assets/logo/django.svg'
import fastapi from '../assets/logo/fastapi.svg'
import postgresql from '../assets/logo/postgresql.svg'
import docker from '../assets/logo/docker.svg'

import boxlLogo from '../assets/logo/boxl-logo.webp'
import landfLogo from '../assets/logo/l&f-logo.svg'

const profile = {
    name : 'Sumit Makker',
    role : 'Full Stack Developer',
    email : 'sumitmakker4@gmail.com',
    // Contact form delivery: get a free access key at https://web3forms.com (enter the email
    // that should receive messages) and paste it here. Leave empty to fall back to opening
    // the visitor's email app.
    web3formsKey : '2e817541-752f-4e42-ac72-19b51acd9d5b',
}

const socials = [
    {label : 'GitHub', icon : 'pi pi-github', link : 'https://github.com/sumitmakker4'},
    {label : 'LinkedIn', icon : 'pi pi-linkedin', link : 'https://www.linkedin.com/in/sumit-makker'},
    {label : 'Instagram', icon : 'pi pi-instagram', link : 'https://www.instagram.com/sumit__makker'},
]

const projects = [
    {
        title : 'Body Mind Therapy',
        category : 'Client website',
        description : 'Website for an integrative therapy and wellness practice, with clear paths to book a free consultation.',
        preview : {
            type : 'immersive',
            main : {image : bodymindShot, x : 0.19, y : 0.15, w : 0.62},
        },
        url : 'bodymindtherapy.in',
        colors : ['#2f7a56', '#0e2a1d'],
        link : 'https://bodymindtherapy.in/',
    },
    {
        title : 'Mindyard',
        category : 'Product',
        description : 'AI-powered assessment and score improvement platform for students, educators and businesses.',
        preview : {
            main : {image : mindyardShot, x : 0.04, y : 0.12, w : 0.47},
            side : {image : mindyardMobile, phone : true},
        },
        url : 'mindyard.in',
        colors : ['#7c3aed', '#1e1b4b'],
        link : 'https://mindyard.in/',
    },
    {
        title : 'Yamin AI',
        category : 'Product',
        description : 'AI growth insights platform that tracks ad campaigns across channels and shows where to grow.',
        preview : {
            type : 'tilt',
            main : {image : yaminShot, x : 0.02, y : 0.13, w : 0.5},
            badge : {icon : 'pi pi-chart-line', label : 'AI insights', value : 'Outperforming by 28%'},
        },
        url : 'app.iamyamin.ai',
        colors : ['#b08d57', '#1a2150'],
        link : 'https://app.iamyamin.ai/login',
    },
    {
        title : 'Job Hunt',
        category : 'Open source',
        description : 'Self-hosted job search dashboard: big companies first, resume match scores and a tailored resume for every job.',
        preview : {
            type : 'focus',
            main : {image : jobHuntShot, x : 0.155, y : 0.2, w : 0.42},
            badge : {score : 86, label : 'Resume match', value : 'Computer Scientist · Adobe'},
        },
        url : 'job-hunt-frontend-30tp.onrender.com',
        colors : ['#4f39f6', '#16134a'],
        link : 'https://job-hunt-frontend-30tp.onrender.com/#jobs',
        code : 'https://github.com/sumitmakker4/job-hunt-frontend',
        tags : ['React', 'FastAPI', 'PostgreSQL'],
    },
    {
        title : 'Claude Buddy',
        category : 'Open source',
        description : 'A tiny animated friend that lives on your Linux desktop and tells you what Claude Code is up to: working, done, or waiting for you.',
        preview : {
            type : 'desktop',
            buddies : [buddyEmberDone, buddyPebbleWorking],
        },
        url : 'Claude Buddy for Linux',
        colors : ['#ea580c', '#2a1610'],
        link : 'https://github.com/sumitmakker4/claude-buddy-linux',
        code : 'https://github.com/sumitmakker4/claude-buddy-linux',
        tags : ['Python', 'Linux'],
    },
]

const experience = [
    {
        company : 'Lyxel & Flamingo',
        role : 'Full Stack Developer',
        period : 'Present',
        current : true,
        logo : landfLogo,
        logoBg : '#ffffff',
        summary : 'Building scalable full stack applications with modern frameworks, owning features from the interface to the API.',
        highlights : [
            'Take on challenging projects across the frontend and backend',
            'Build scalable applications with a strong focus on user experience',
            'Optimise performance so products stay fast as they grow',
        ],
        focus : ['Full stack', 'Scalable apps', 'UX', 'Performance'],
    },
    {
        company : 'BOXL Technologies',
        role : 'Junior Web Developer',
        period : 'First role',
        logo : boxlLogo,
        logoBg : '#0a0a0a',
        summary : 'Where I learned to ship real client work as part of a team.',
        highlights : [
            'Built responsive websites for client projects with React.js and Node.js',
            'Integrated backend APIs into production frontends',
            'Learned to write clean, maintainable code and deliver on time',
        ],
        focus : ['React.js', 'Node.js', 'REST APIs', 'Client projects'],
    },
]

const journeyStart = {
    title : 'Where it started',
    summary : 'Android apps in Java and Kotlin, then hybrid apps with React Native, before moving into full web development.',
    focus : ['Java', 'Kotlin', 'React Native'],
}

const skills = [
    {
        group : 'AI',
        icon : 'pi pi-sparkles',
        description : 'Adding AI to real products: LLM features, retrieval and agents.',
        highlight : true,
        items : [
            {label : 'LLM integration', pi : 'pi pi-microchip-ai'},
            {label : 'OpenAI & Claude APIs', pi : 'pi pi-sparkles'},
            {label : 'Prompt engineering', pi : 'pi pi-pencil'},
            {label : 'RAG & embeddings', pi : 'pi pi-database'},
            {label : 'AI agents & tool use', pi : 'pi pi-sitemap'},
            {label : 'Vector search', pi : 'pi pi-search'},
            {label : 'AI coding tools', pi : 'pi pi-code'},
        ],
    },
    {
        group : 'Backend',
        icon : 'pi pi-server',
        description : 'APIs, data models and the services behind the interface.',
        items : [
            {label : 'Python', icon : python},
            {label : 'Django', icon : django},
            {label : 'Django REST Framework', icon : django},
            {label : 'FastAPI', icon : fastapi},
            {label : 'Node.js', icon : nodejs},
            {label : 'PostgreSQL', icon : postgresql},
            {label : 'MongoDB', icon : mongodb},
        ],
    },
    {
        group : 'Frontend',
        icon : 'pi pi-desktop',
        description : 'Fast, responsive interfaces people enjoy using.',
        items : [
            {label : 'JavaScript', icon : js},
            {label : 'React', icon : react},
            {label : 'Next.js', icon : nextjs, invert : true},
            {label : 'Tailwind CSS', icon : tailwind},
            {label : 'Bootstrap', icon : bootstrap},
        ],
    },
    {
        group : 'Mobile & tools',
        icon : 'pi pi-mobile',
        description : 'Where I started, and what keeps shipping smooth.',
        items : [
            {label : 'React Native', icon : react},
            {label : 'Java', icon : java},
            {label : 'Kotlin', icon : kotlin},
            {label : 'Docker', icon : docker},
            {label : 'Git', icon : git},
        ],
    },
]

export {
    profile,
    socials,
    projects,
    experience,
    journeyStart,
    skills,
}
