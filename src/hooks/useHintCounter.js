// maxAttempts번 틀리면 힌트 노출
export function useHintCounter(failCount, maxAttempts = 3) {
    const remaining = Math.max(0, maxAttempts - failCount);
    const showHint = remaining === 0;
    return { remaining, showHint, maxAttempts };
}