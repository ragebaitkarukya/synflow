export interface TelemetryConfig {
    rapidSwitchThresholdMs: number;
    rapidSwitchPenalty: number;
    scrollAnomalyThresholdMs: number;
    scrollAnomalyPenalty: number;
    maxFatigueScore: number;
}

const DEFAULT_CONFIG: TelemetryConfig = {
    rapidSwitchThresholdMs: 3000,
    rapidSwitchPenalty: 15,
    scrollAnomalyThresholdMs: 500, // Erratic short bursts of scrolling
    scrollAnomalyPenalty: 5,
    maxFatigueScore: 100
};

export class TelemetryTracker {
    private config: TelemetryConfig;
    private switchCount = 0;
    private lastSwitchTime = Date.now();
    private lastScrollTime = Date.now();
    private scrollEventCount = 0;
    private accumulatedFatigueScore = 0;

    constructor(config: Partial<TelemetryConfig> = {}) {
        this.config = { ...DEFAULT_CONFIG, ...config };
    }

    /**
     * Called when a tab switch occurs in the browser.
     * Returns the new accumulated fatigue score.
     */
    public onTabSwitch(): number {
        const now = Date.now();
        const timeSinceLastSwitch = now - this.lastSwitchTime;

        // If switching tabs rapidly (e.g., under 3 seconds), increase fatigue
        if (timeSinceLastSwitch < this.config.rapidSwitchThresholdMs) {
            this.addFatigue(this.config.rapidSwitchPenalty);
        }

        this.switchCount++;
        this.lastSwitchTime = now;

        return this.accumulatedFatigueScore;
    }

    /**
     * Called when a scroll event fires.
     * Debounces and calculates rapid, erratic scrolling typical of loss of focus.
     */
    public onScroll(): number {
        const now = Date.now();
        const timeSinceLastScroll = now - this.lastScrollTime;

        if (timeSinceLastScroll < this.config.scrollAnomalyThresholdMs) {
            this.scrollEventCount++;
            // If we get many rapid scroll chunks in a short period
            if (this.scrollEventCount > 10) {
                this.addFatigue(this.config.scrollAnomalyPenalty);
                this.scrollEventCount = 0; // reset burst counter
            }
        } else {
            // Normal scroll pausing
            this.scrollEventCount = 0;
        }

        this.lastScrollTime = now;
        return this.accumulatedFatigueScore;
    }

    private addFatigue(amount: number) {
        this.accumulatedFatigueScore = Math.min(
            this.accumulatedFatigueScore + amount,
            this.config.maxFatigueScore
        );
    }

    public getScore(): number {
        return this.accumulatedFatigueScore;
    }

    public getStats() {
        return {
            score: this.accumulatedFatigueScore,
            switches: this.switchCount
        }
    }

    public reset(): void {
        this.accumulatedFatigueScore = 0;
        this.switchCount = 0;
        this.scrollEventCount = 0;
        this.lastSwitchTime = Date.now();
        this.lastScrollTime = Date.now();
    }
}

// Singleton instance for easy consumption
export const tracker = new TelemetryTracker();
