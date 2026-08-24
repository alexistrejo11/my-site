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
    id: 'spring-boot-framework',
    title: 'Spring Boot & Spring Framework',
    type: 'course',
    platform: 'udemy',
    provider: 'Udemy',
    description:
      'Spring IoC, dependency injection, MVC, JPA, REST APIs, validation, security, and testing.',
    topics: ['Java', 'Spring', 'REST', 'JPA'],
    media: {
      type: 'thumbnail',
      src: '/learning/spring-boot-course.svg',
      alt: 'Spring Boot and Spring Framework course cover',
    },
    appliedIn: [
      {
        name: 'Drugstore Platform',
        projectSlug: 'drugstore-platform',
      },
      { name: 'Bank API' },
    ],
    url: 'https://www.udemy.com/',
    certificateUrl: 'https://www.udemy.com/',
    status: 'completed',
    completedAt: '2025',
  },
];
