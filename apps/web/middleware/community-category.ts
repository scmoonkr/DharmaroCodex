export default defineNuxtRouteMiddleware(async (to) => {
  const { tenant, fetchTenant } = useTenant();

  if (!tenant.value.slug || (tenant.value.slug === "portal" && tenant.value.categories.length === 0)) {
    await fetchTenant();
  }

  if (!tenant.value.features.community) {
    return abortNavigation(createError({
      statusCode: 404,
      statusMessage: "Page Not Found"
    }));
  }

  const category = String(to.params.category ?? "").toLowerCase();
  const isValidCategory = tenant.value.categories.some((item) => item.slug === category);

  if (!isValidCategory) {
    return abortNavigation(createError({
      statusCode: 404,
      statusMessage: "Page Not Found"
    }));
  }
});