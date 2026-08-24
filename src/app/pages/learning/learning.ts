import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../shared/header/header';
import { LEARNING_RESOURCES } from './learning.data';
import {
  LEARNING_PLATFORM_LABELS,
  LEARNING_TYPE_ICONS,
  LEARNING_TYPE_LABELS,
  LearningPlatform,
  LearningResourceType,
  LearningTypeFilter,
} from './learning.model';

const FILTER_OPTIONS: { id: LearningTypeFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'book', label: 'Books' },
  { id: 'course', label: 'Courses' },
  { id: 'video-series', label: 'Video Series' },
  { id: 'documentation', label: 'Docs' },
];

@Component({
  selector: 'app-learning',
  imports: [Header, RouterLink],
  templateUrl: './learning.html',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex: 1 1 auto;
      width: 100%;
      position: relative;
      isolation: isolate;
    }
  `,
})
export class Learning {
  readonly resources = LEARNING_RESOURCES;
  readonly filterOptions = FILTER_OPTIONS;
  readonly activeFilter = signal<LearningTypeFilter>('all');

  readonly filteredResources = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') return this.resources;
    return this.resources.filter((r) => r.type === filter);
  });

  readonly typeCounts = computed(() => {
    const counts: Partial<Record<LearningTypeFilter, number>> = {
      all: this.resources.length,
    };
    for (const resource of this.resources) {
      counts[resource.type] = (counts[resource.type] ?? 0) + 1;
    }
    return counts;
  });

  setFilter(filter: LearningTypeFilter): void {
    this.activeFilter.set(filter);
  }

  typeLabel(type: LearningResourceType): string {
    return LEARNING_TYPE_LABELS[type];
  }

  typeIcon(type: LearningResourceType): string {
    return LEARNING_TYPE_ICONS[type];
  }

  platformLabel(platform: LearningPlatform): string {
    return LEARNING_PLATFORM_LABELS[platform];
  }

  filterCount(filter: LearningTypeFilter): number {
    return this.typeCounts()[filter] ?? 0;
  }
}
