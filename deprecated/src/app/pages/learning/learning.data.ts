import { LearningResource } from './learning.model';

/** Sketch data — replace with real resources as you curate the list. */
export const LEARNING_RESOURCES: LearningResource[] = [
  {
    id: 'effective-java',
    title: 'Effective Java',
    type: 'book',
    author: 'Joshua Bloch',
    description:
      'Java API design, object creation, generics, enums, lambdas, concurrency, and effective language patterns.',
    topics: ['Java', 'API Design', 'Generics', 'Concurrency'],
    media: {
      type: 'cover',
      src: '/learning/effective-java.svg',
      alt: 'Effective Java book cover',
    },
    appliedIn: [{ name: 'Java projects' }],
    status: 'reference',
    completedAt: '2024',
  },
  {
    id: 'kafka-spring-fundamentals',
    title: 'Apache Kafka Fundamentals & Spring Boot Integration',
    type: 'video-series',
    platform: 'youtube',
    provider: 'Sample Channel',
    description:
      'Deep dive into Kafka architecture, brokers, partitions, consumer groups, ZooKeeper vs KRaft, and Spring Boot integration.',
    topics: ['Kafka', 'Spring Boot', 'KRaft', 'Consumer Groups'],
    media: {
      type: 'thumbnail',
      src: '/learning/kafka-spring.svg',
      alt: 'Kafka and Spring Boot video series thumbnail',
    },
    appliedIn: [
      {
        name: 'Drugstore Platform',
        projectSlug: 'drugstore-platform',
      },
    ],
    url: 'https://www.youtube.com/',
    status: 'completed',
    completedAt: '2026',
  },
  {
    id: 'aprende-programacion-backend-en-csharp-net',
    title: 'Aprende Programación Backend en C# .NET',
    type: 'course',
    platform: 'udemy',
    provider: 'Udemy',
    description: 'Desarrollo de backend aprendiendo por medio de conceptos.',
    topics: ['C#', 'Backend', 'REST', 'API', 'NET'],
    media: {
      type: 'thumbnail',
      src: '/learning/udemy/aprende-programacion-backend-csharp-net.jpg',
      alt: 'Aprende Programación Backend en C# .NET course cover',
    },
    appliedIn: [],
    url: 'https://www.udemy.com/course/aprende-programacion-backend-en-c-net/',
    certificateUrl:
      'https://udemy-certificate.s3.amazonaws.com/image/UC-835f8b8e-b041-453b-a521-81555da58a34.jpg?v=1705362497000',
    status: 'completed',
    completedAt: '2024',
  },
  {
    id: 'go-the-complete-guide',
    title: 'Go - The Complete Guide',
    type: 'course',
    platform: 'udemy',
    provider: 'Udemy',
    description:
      'Learn Go ("Golang") from the ground up &amp; in great depth by building multiple demo projects, incl. a REST API.',
    topics: ['Go', 'Backend', 'REST', 'API'],
    media: {
      type: 'thumbnail',
      src: '/learning/udemy/go-the-complete-guide.jpg',
      alt: 'Go - The Complete Guide course cover',
    },
    appliedIn: [
      {
        name: 'All Go Projects',
        projectSlug: 'all-go-projects',
      },
    ],
    url: 'https://www.udemy.com/course/go-the-complete-guide/',
    certificateUrl: 'https://www.udemy.com/',
    status: 'completed',
    completedAt: '2024',
  },
];
