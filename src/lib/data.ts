import { PlaceHolderImages } from './placeholder-images';
import type { Project, Skill, Animation } from './types';

export const projects: Project[] = [
  {
    title: 'Sentiment Analysis Model',
    description: 'A deep learning model to classify text sentiment with high accuracy.',
    tags: ['projectTagML', 'projectTagDataViz'],
    image: PlaceHolderImages.find(img => img.id === 'project-1'),
    link: '#',
  },
  {
    title: 'Real-time Object Detection',
    description: 'An application that uses a custom-trained YOLO model for real-time object detection via a web interface.',
    tags: ['projectTagML', 'projectTagWeb'],
    image: PlaceHolderImages.find(img => img.id === 'project-2'),
    link: '#',
  },
  {
    title: 'Interactive Data Dashboard',
    description: 'A web-based dashboard for visualizing complex datasets, built with React and D3.js.',
    tags: ['projectTagDataViz', 'projectTagWeb'],
    image: PlaceHolderImages.find(img => img.id === 'project-3'),
    link: '#',
  },
];

export const skills: Skill[] = [
  { name: 'Python', level: 95 },
  { name: 'TypeScript', level: 90 },
  { name: 'TensorFlow / PyTorch', level: 92 },
  { name: 'Scikit-learn', level: 88 },
  { name: 'React / Next.js', level: 95 },
  { name: 'Node.js', level: 85 },
  { name: 'SQL / NoSQL', level: 87 },
  { name: 'Docker & Kubernetes', level: 80 },
];

export const animations: Animation[] = [
    {
        id: 'anim-1',
        title: 'Generative Abstract Art',
        description: 'An interactive animation exploring generative patterns.',
        image: PlaceHolderImages.find(img => img.id === 'animation-1'),
    },
    {
        id: 'anim-2',
        title: 'Particle System Simulator',
        description: 'A simulation of particle physics with user-controllable parameters.',
        image: PlaceHolderImages.find(img => img.id === 'animation-2'),
    },
    {
        id: 'anim-3',
        title: '3D Voxel Morph',
        description: 'A morphing 3D voxel landscape that reacts to audio input.',
        image: PlaceHolderImages.find(img => img.id === 'animation-3'),
    },
];
