export default defineNuxtRouteMiddleware(async () => {
  const { tenant, fetchTenant } = useTenant();

  if (!tenant.value.slug || tenant.value.slug === "portal") {
    await fetchTenant();
  }

  if (!tenant.value.features.schedule) {
    return abortNavigation(createError({
      statusCode: 404,
      statusMessage: "Page Not Found"
    }));
  }
});