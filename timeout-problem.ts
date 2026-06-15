type Job = () => Promise<void>;

class TaskQueue {
  private queue: Job[] = [];
  private running = false;
  public static maxTimeout: number = 300;
  private timeoutLimit: number;

  constructor(timeoutMs: number) {
    this.timeoutLimit = timeoutMs;
  }

  enqueue(job: Job): void {
    this.queue.push(job);
    if (!this.running) {
      this.run();
    }
  }

  // Returns timeout error for jobs that runs more than timeoutLimit
  private async run(): Promise<void> {
    this.running = true;
    while (this.queue.length > 0) {
      const job = this.queue.shift()!;
      const jobPromise = job();
      const timeoutPromise = new Promise<void>((_, reject) =>
        setTimeout(() => {
          job();
          reject(new Error("timeout"));
        }, this.timeoutLimit),
      );

      try {
        await Promise.race([jobPromise, timeoutPromise]);
        console.log("Job completed: PASSED");
      } catch (error) {
        console.log("Job timed out: FAILED");
      }
    }
    this.running = false;
  }
}

// Helper: resolves after `ms` milliseconds
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Helper: returns a job that takes `ms` milliseconds to complete
function slowJob(ms: number, label: string): Job {
  return async () => {
    await delay(ms);
    console.log(`${label} completed`);
  };
}

// Your code starts here
let taskQueue = new TaskQueue(100); // Set timeout to 100ms

// Enqueue jobs
taskQueue.enqueue(slowJob(50, "test 50")); // This should pass
taskQueue.enqueue(slowJob(TaskQueue.maxTimeout, "test expected")); // This should fail when TaskQueue is initialized with 100ms
