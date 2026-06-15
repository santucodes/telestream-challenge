# Problem Statement

The provided code implements a TaskQueue that runs async jobs one at a time. It works correctly, but has a problem: if a job hangs indefinitely, the entire queue stalls.
Your task is to add timeout support to TaskQueue. Jobs that complete within the timeout are considered passed. Jobs that exceed the timeout are considered failed. The queue should log the result and move on without crashing.
Modify TaskQueue so that:
The constructor accepts a timeoutMs: number parameter
Each job is raced against that timeout
If the job completes in time: log "Job completed: PASSED" and continue
If the job exceeds the timeout: log "Job timed out: FAILED" and continue to the next job without crashing the queue
Then enqueue two jobs to demonstrate the behaviour:
A job that completes in 50ms with a 100ms timeout should log PASSED
A job that takes 300ms with a 100ms timeout should log FAILED
