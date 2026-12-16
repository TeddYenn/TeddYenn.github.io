import { Monitor, Users } from 'lucide-react';

const teachingItems = [
    {
        title: 'Visual Statistics Apps',
        icon: <Monitor className="text-white" size={24} />,
        color: 'bg-orange-600',
        description: 'Interactive Python/Streamlit applications designed to demonstrate complex statistical concepts for students.',
        details: ['Probability Distributions', 'Hypothesis Testing', 'Regression Analysis']
    },
    {
        title: 'Workshops & Lectures',
        icon: <Users className="text-white" size={24} />,
        color: 'bg-slate-600',
        description: 'Invited talks and hands-on workshops at international universities and conferences.',
        details: ['Kasetsart University (Thailand)', 'PAG Conference (San Diego)', 'Genomic Data Analysis Workshop']
    }
];

export default teachingItems;
