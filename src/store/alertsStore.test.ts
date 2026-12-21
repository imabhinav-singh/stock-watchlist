import { beforeEach, describe, expect, it } from "vitest";
import { startPriceAlerts, useAlertsStore } from "./alertsStore";

beforeEach(() => {
  localStorage.removeItem("marketdesk:price-alerts:v1");
  useAlertsStore.setState({ alerts: [], notifications: [] });
});

describe("price alert crossing evaluation", () => {
  it("triggers an above alert once when price crosses the target", () => {
    const alert = useAlertsStore.getState().addAlert("TCS", 380_500, "above");
    expect(alert).not.toBeNull();
    useAlertsStore.getState().evaluateCrossing("TCS", 380_000, 380_600);
    expect(useAlertsStore.getState().alerts[0].status).toBe("triggered");
    expect(useAlertsStore.getState().notifications).toHaveLength(1);
    useAlertsStore.getState().evaluateCrossing("TCS", 380_600, 380_900);
    expect(useAlertsStore.getState().notifications).toHaveLength(1);
  });

  it("queues every alert crossed by the same market tick", () => {
    useAlertsStore.getState().addAlert("SBIN", 85_100, "above");
    useAlertsStore.getState().addAlert("SBIN", 85_300, "above");
    useAlertsStore.getState().evaluateCrossing("SBIN", 85_000, 85_500);
    expect(
      useAlertsStore
        .getState()
        .alerts.every((alert) => alert.status === "triggered"),
    ).toBe(true);
    expect(useAlertsStore.getState().notifications).toHaveLength(2);
  });

  it("handles a target set at the current price", () => {
    useAlertsStore.getState().addAlert("ITC", 42_000, "above");
    useAlertsStore.getState().evaluateCrossing("ITC", 42_000, 42_100);
    expect(useAlertsStore.getState().alerts[0].status).toBe("triggered");
  });

  it("triggers a below alert only on a downward crossing", () => {
    useAlertsStore.getState().addAlert("INFY", 164_000, "below");
    useAlertsStore.getState().evaluateCrossing("INFY", 165_000, 164_500);
    expect(useAlertsStore.getState().alerts[0].status).toBe("active");
    useAlertsStore.getState().evaluateCrossing("INFY", 164_500, 163_900);
    expect(useAlertsStore.getState().alerts[0].status).toBe("triggered");
    expect(useAlertsStore.getState().notifications).toHaveLength(1);
  });

  it("persists triggered status so a reloaded alert cannot toast again", () => {
    const stop = startPriceAlerts();
    useAlertsStore.getState().addAlert("LT", 360_500, "above");
    useAlertsStore.getState().evaluateCrossing("LT", 360_000, 361_000);
    const saved = JSON.parse(
      localStorage.getItem("marketdesk:price-alerts:v1") ?? "[]",
    );
    expect(saved[0].status).toBe("triggered");
    useAlertsStore.setState({ alerts: saved, notifications: [] });
    useAlertsStore.getState().evaluateCrossing("LT", 360_000, 361_000);
    expect(useAlertsStore.getState().notifications).toHaveLength(0);
    stop();
  });

  it("does not trigger an alert after it has been deleted", () => {
    const alert = useAlertsStore
      .getState()
      .addAlert("RELIANCE", 145_500, "above");
    expect(alert).not.toBeNull();
    useAlertsStore.getState().deleteAlert(alert!.id);
    useAlertsStore.getState().evaluateCrossing("RELIANCE", 145_000, 146_000);
    expect(useAlertsStore.getState().alerts).toHaveLength(0);
    expect(useAlertsStore.getState().notifications).toHaveLength(0);
  });

  it("rejects invalid target prices", () => {
    expect(useAlertsStore.getState().addAlert("TCS", 0, "above")).toBeNull();
    expect(
      useAlertsStore.getState().addAlert("UNKNOWN", 100, "above"),
    ).toBeNull();
  });
});
