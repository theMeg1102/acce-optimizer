export function shouldRunInitialDiscovery(params: {
  enabled: boolean;
  autoDiscoverOnStartup: boolean;
  inventoryRecordCount: number;
  pendingTelemetryCount?: number;
}): boolean {
  return params.enabled && params.autoDiscoverOnStartup &&
    (params.inventoryRecordCount === 0 || (params.pendingTelemetryCount ?? 0) > 0);
}
