import tbia1 from '../assets/tbia-award/tbia-award-1.jpg';
import tbia2 from '../assets/tbia-award/tbia-award-2.jpg';
import tbia3 from '../assets/tbia-award/tbia-award-3.jpg';
import tbia4 from '../assets/tbia-award/tbia-award-4.jpg';

import ciep1 from '../assets/ciep-visit/ciep-visit-1.jpg';
import ciep2 from '../assets/ciep-visit/ciep-visit-2.jpg';
import ciep3 from '../assets/ciep-visit/ciep-visit-3.jpg';
import ciep4 from '../assets/ciep-visit/ciep-visit-4.jpg';

import pag321 from '../assets/pag32/pag32-1.jpg';
import pag322 from '../assets/pag32/pag32-2.png';
import pag323 from '../assets/pag32/pag32-3.png';

const experiences = [
    {
        id: 'master',
        type: 'education',
        period: '2023 - 2025',
        role: 'MS in Agronomy (Biostatistics Division)',
        institution: 'National Chung Hsing University (NCHU)',
        location: 'Taichung, Taiwan',

        details: {
            longDescription: 'Thesis focused on "ShiNyP: Platform for SNP Data Analysis and Visualization". Advised by Dr. Chung-Feng Kao. Gained strong foundation in reusable population genetics analysis pipeline and R package development.',
            achievements: [
                'GPA: 4.17/4.30; 36 credits of 17 courses',
                'Completed 3 research studies: ShiNyP platform, GWAS for rice, Selection footprints in edamame',
                'Attended 2 university visits: Tokyo University of Agriculture, Texas A&M University',
                'Received 3 travel grants, 4 scholarships, 5 academic awards, 2 hackathon awards'
            ],
            activities: [
                {
                    id: 'tbia-award',
                    title: 'Most Popular Award | 2nd TBIA Open Data Hackathon',
                    year: 'Aug 2025',
                    category: 'Bio-Databases Hackathon',
                    type: 'Award',
                    location: 'Taipei, Taiwan',
                    details: {
                        description: 'I led a team to develop a platform to support conservation engagement and provide open-data resources for leopard cat (Prionailurus bengalensis), an endangered species in Taiwan.',
                        images: [tbia1, tbia2, tbia3, tbia4],
                        links: [
                            { label: 'Project Link', url: 'https://teddyhuang.shinyapps.io/Shihu/' },
                            { label: 'Event Page', url: 'https://2024testforme.my.canva.site/tbia2025-dataathon' },
                            { label: 'Event Outcomes', url: 'https://tbiadata.tw/zh-hant/news/detail/39' }
                        ]
                    }
                },
                {
                    id: 'tsc-award',
                    title: 'Competitive Award | 18th TSC Thesis Competition',
                    year: 'Aug 2025',
                    category: 'AI Thesis Competition',
                    type: 'Award',
                    location: 'Taipei, Taiwan',
                    details: {
                        description: 'I received the competitive award for my thesis "ShiNyP: Platform for SNP Data Analysis and Visualization".',
                        images: [],
                        links: [
                            { label: 'Event Page', url: 'https://www.facebook.com/TopcoAward' }
                        ]
                    }
                },
                {
                    id: 'ciep-visit',
                    title: 'CIEP Participant | Tokyo University of Agriculture',
                    year: 'Jul-Aug 2025',
                    category: 'Visiting Program',
                    type: 'Program',
                    location: 'Tokyo, Japan',
                    details: {
                        description: 'I visited Tokyo University of Agriculture to learn about the issues in sustainable agriculture. This year, the program was based at Okhotsk Campus, Tokyo University of Agriculture, Abashiri, Hokkaido. A total of 28 participants joined the program, including 16 Japanese students and 12 international students from 8 universities in 9 countries and regions.',
                        images: [ciep1, ciep2, ciep3, ciep4],
                        links: [
                            { label: 'Event Page', url: 'https://www.nodai.ac.jp/english/ip/international-students-summit/' }
                        ]
                    }
                },
                {
                    id: 'ch-biotech',
                    title: 'Gold Award | 6th CH Biotech Innovation Award',
                    year: 'Jul 2024',
                    category: 'Agri-Biotech Research Innovation Competition',
                    type: 'Award',
                    location: 'Taipei, Taiwan',
                    details: {
                        description: 'Recognized for the development of a novel algorithm for detecting genetic variants in polyploid crops. The project was selected as the top innovation among 50+ entries.',
                        images: [],
                        links: [
                            { label: 'Event Page', url: 'https://www.chbio.com/en/latest_news/july-15-2025-the-ch-biotech-innovation-award-showcases-taiwans-rd-strengths-and-more-importantly-creates-value-on-the-global-stage/' }
                        ]
                    }
                },
                {
                    id: 'tamu-visit',
                    title: 'Visiting Student | Texas A&M University',
                    year: 'Nov 2024 - Feb 2025',
                    category: 'Research Visiting Program',
                    type: 'Program',
                    location: 'College Station, USA',
                    details: {
                        description: 'I visited Texas A&M University to learn about the latest research in agronomy and biotechnology.',
                        images: [],
                        links: [
                            { label: 'Texas A&M University', url: 'https://www.tamu.edu/' }
                        ]
                    }
                },
                {
                    id: 'cssa-award',
                    title: 'Top 15 Finalist | Diversity Student Poster Contest, CSSA',
                    year: 'Nov 2024',
                    category: 'Poster Competition',
                    type: 'Award',
                    location: 'San Antonio, USA',
                    details: {
                        description: 'I received the top 15 finalist award for my poster presentation at the CSSA Diversity Student Poster Contest.',
                        images: [],
                        links: [
                            { label: 'Event Page', url: 'https://www.sciencesocieties.org/files/meetings/student-competition-descriptions.pdf' },
                            { label: 'Event Outcomes', url: 'https://www.sciencesocieties.org/publications/csa-news/2025/june/highlights-from-the-diversity-student-poster-competition' }
                        ]
                    }
                },
                {
                    id: 'spc6-award',
                    title: '2nd Place | 6th Science Paper Competition, NCHU',
                    year: 'Jun 2024',
                    category: 'Thesis Competition',
                    type: 'Award',
                    location: 'Taichung, Taiwan',
                    details: {
                        description: 'I received the top 2nd place award for my thesis presentation at the 6th Science Paper Competition.',
                        images: [],
                        links: [
                            { label: 'Event Page', url: 'https://sites.google.com/email.nchu.edu.tw/scientific-paper-competition/%E6%AD%B7%E5%B1%86%E8%8A%B1%E7%B5%AE-highlights/%E7%AC%AC%E5%85%AD%E5%B1%86-2023' }
                        ]
                    }
                },
                {
                    id: 'aodh-award',
                    title: 'Top 10 Finalist | 2023 Agriculture Open Data Hackathon, MOA, Taiwan',
                    year: 'Nov 2023',
                    category: 'Hackathon',
                    type: 'Award',
                    location: 'Taipei, Taiwan',
                    details: {
                        description: 'I received the top 10 finalist award for my hackathon presentation at the 2023 Agriculture Open Data Hackathon.',
                        images: [],
                        links: [
                            { label: 'Event Page', url: 'https://data.moa.gov.tw/HackathonA/Home.aspx?ID=1' }
                        ]
                    }
                },
                {
                    id: 'thai-visit',
                    title: 'Invited Speaker | Kasetsart University',
                    year: 'Nov 2023',
                    category: 'Visiting Student',
                    type: 'Presentation',
                    location: 'Bangkok, Thailand',
                    details: {
                        description: 'I visited Kasetsart University to give a talk on my research.',
                        images: [],
                        links: [
                            { label: 'Kasetsart University', url: 'https://www.ku.ac.th/en/community-home' }
                        ]
                    }
                },
            ]
        }
    },
    {
        id: 'tamu',
        type: 'work',
        period: 'Nov 2024 - Feb 2025',
        role: 'Visiting Scholar',
        institution: 'Texas A&M University (TAMU)',
        location: 'College Station, USA',

        details: {
            longDescription: 'Worked in a genomic editing lab (PI: Dr. Endang M. Septiningsih), focusing on identifying genetic markers associated with hypoxic germination tolerance in rice. Utilized high-performance computing clusters to process and analyze SNP data. During my visit, I also attended two conferences, departmental seminars, lab meetings, and university events.',
            achievements: [],
            activities: [
                {
                    id: 'pag32-conf',
                    title: 'The 32nd Plant and Animal Genome Conference (PAG 32)',
                    year: 'Jan 2025',
                    category: 'International Conference',
                    type: 'Presentation',
                    location: 'San Diego, USA',
                    details: {
                        description: '',
                        images: [pag321, pag322, pag323],
                        links: [
                            { label: 'My Talk', url: 'https://plan.core-apps.com/pag32/event/4d484110adf7a8fd65f25ede0bea4d5f' },
                            { label: 'PAG Website', url: 'https://intlpag.org/' }
                        ]
                    }
                },
                {
                    id: 'asa2024-conf',
                    title: 'ASA, CSSA, SSSA International Annual Meeting 2024',
                    year: 'Nov 2024',
                    category: 'International Conference',
                    type: 'Presentation',
                    location: 'San Antonio, USA',
                    details: {
                        description: '',
                        images: [],
                        links: []
                    }
                }
            ]
        }
    },
    {
        id: 'undergrad',
        type: 'education',
        period: '2019 - 2023',
        role: 'BS in Agronomy',
        institution: 'National Chung Hsing University (NCHU)',
        location: 'Taichung, Taiwan',
        details: {
            longDescription: 'Comprehensive study of crop physiology, genetics, and breeding as well as agricultural statistics, data analysis, and visualization. Completed a research project on "A Multiple Phenotype Imputation for Core Collection in Taiwanese Edamames".',
            achievements: [
                'GPA: 3.93/4.30; 162 credits of 73 courses',
                'Conducted a government-funded grant project & it was recognized as the best research outcomes nationally (top 2-3% of applicants)',
                'Attended a university visit: Northwest A&F University',
                'Received 4 scholarships, 4 academic awards'
            ],
            activities: [
                {
                    id: 'rca-award',
                    title: 'Research Creation Award | College Student Research Project, NTSC, Taiwan',
                    year: 'Jul 2023',
                    category: 'Funded Research Project & Award',
                    type: 'Award',
                    location: 'Taipei, Taiwan',
                    details: {
                        description: '',
                        images: [],
                        links: []
                    }
                },
                {
                    id: 'ch4-biotech',
                    title: 'Bronze Award | 4th CH Biotech Innovation Award',
                    year: 'Jul 2023',
                    category: 'Agri-Biotech Research Innovation Competition',
                    type: 'Award',
                    location: 'Nantou, Taiwan',
                    details: {
                        description: 'Recognized for the development of a novel algorithm for detecting genetic variants in polyploid crops. The project was selected as the top innovation among 50+ entries.',
                        images: [],
                        links: [
                            { label: 'Innovation Award', url: 'https://www.chbio.com/en/latest_news/2023-07-20-prizes-for-the-fourth-ch-biotech-innovation-awards-amounted-to-nt1-52-million-discover-the-research-stories-of-many-students-working-silently/?srsltid=AY6E960m1GvvCbpiUNkCjbTkjDKEoUH8aVCkyQYfsxI8cVv8dJK0QkHK' }
                        ]
                    }
                },
                {
                    id: 'nwau-visit',
                    title: 'Visiting Student | Northwest A&F University',
                    year: 'Jun-Jul 2023',
                    category: 'Visiting Program',
                    type: 'Program',
                    location: 'Yangling, China',
                    details: {
                        description: 'I visited Northwest A&F University to learn about the latest research in agronomy and biotechnology.',
                        images: [],
                        links: [
                            { label: 'NWAU', url: 'https://www.nwafu.edu.cn/' }
                        ]
                    }
                },
                {
                    id: 'spc5-award',
                    title: '3rd Place | 5th Science Paper Competition, NCHU',
                    year: 'Jun 2023',
                    category: 'Thesis Competition',
                    type: 'Award',
                    location: 'Taichung, Taiwan',
                    details: {
                        description: 'I received the 3rd place award for my thesis presentation at the 5th Science Paper Competition.',
                        images: [],
                        links: [
                            { label: 'NCHU', url: 'https://www.nchu.edu.tw/' }
                        ]
                    }
                },
                {
                    id: 'poster-award',
                    title: 'Outstanding Poster | 2023 Taiwan Society of Agronomy Annual Meeting',
                    year: 'May 2023',
                    category: 'Poster Presentation',
                    type: 'Award',
                    location: 'Taichung, Taiwan',
                    details: {
                        description: '',
                        images: [],
                        links: []
                    }
                },
                {
                    id: 'spc4-award',
                    title: '2nd Place | 4th Science Paper Competition, NCHU',
                    year: 'Jun 2022',
                    category: 'Thesis Competition',
                    type: 'Award',
                    location: 'Taichung, Taiwan',
                    details: {
                        description: 'I received the 2nd place award for my thesis presentation at the 4th Science Paper Competition.',
                        images: [],
                        links: [
                            { label: 'NCHU', url: 'https://www.nchu.edu.tw/' }
                        ]
                    }
                },
            ]
        }
    }
];

export default experiences;
