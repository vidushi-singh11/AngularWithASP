import { Component, OnInit, computed, signal } from '@angular/core';

export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskCategory = 'Outdoor' | 'Indoor' | 'Travel' | 'Errands';
export type TaskFilter = 'all' | 'active' | 'completed';

export interface PlannerTask {
  id: number;
  title: string;
  priority: TaskPriority;
  category: TaskCategory;
  completed: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'angularwithasp.planner.tasks';

const SEED_TASKS: PlannerTask[] = [
  {
    id: 1,
    title: 'Check 5-day forecast before weekend trip',
    priority: 'high',
    category: 'Travel',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'Plan morning walk while AQI is low',
    priority: 'medium',
    category: 'Outdoor',
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Confirm global standup time across London & Tokyo',
    priority: 'low',
    category: 'Indoor',
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  public readonly tasks = signal<PlannerTask[]>([]);
  public readonly filter = signal<TaskFilter>('all');
  public readonly search = signal('');
  public readonly newTitle = signal('');
  public readonly newPriority = signal<TaskPriority>('medium');
  public readonly newCategory = signal<TaskCategory>('Outdoor');

  public readonly categories: TaskCategory[] = ['Outdoor', 'Indoor', 'Travel', 'Errands'];

  public readonly completedCount = computed(() => this.tasks().filter((t) => t.completed).length);
  public readonly activeCount = computed(() => this.tasks().filter((t) => !t.completed).length);
  public readonly completionPercent = computed(() => {
    const total = this.tasks().length;
    return total === 0 ? 0 : Math.round((this.completedCount() / total) * 100);
  });

  public readonly filteredTasks = computed(() => {
    const f = this.filter();
    const q = this.search().trim().toLowerCase();

    return this.tasks().filter((task) => {
      if (f === 'active' && task.completed) return false;
      if (f === 'completed' && !task.completed) return false;
      if (q && !task.title.toLowerCase().includes(q) && !task.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  });

  ngOnInit(): void {
    this.tasks.set(this.loadTasks());
  }

  addTask(): void {
    const title = this.newTitle().trim();
    if (!title) return;

    const next: PlannerTask = {
      id: Date.now(),
      title,
      priority: this.newPriority(),
      category: this.newCategory(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this.tasks.update((list) => [next, ...list]);
    this.newTitle.set('');
    this.saveTasks();
  }

  toggleTask(id: number): void {
    this.tasks.update((list) =>
      list.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
    this.saveTasks();
  }

  deleteTask(id: number): void {
    this.tasks.update((list) => list.filter((t) => t.id !== id));
    this.saveTasks();
  }

  clearCompleted(): void {
    this.tasks.update((list) => list.filter((t) => !t.completed));
    this.saveTasks();
  }

  private loadTasks(): PlannerTask[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return SEED_TASKS;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : SEED_TASKS;
    } catch {
      return SEED_TASKS;
    }
  }

  private saveTasks(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks()));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }
}
