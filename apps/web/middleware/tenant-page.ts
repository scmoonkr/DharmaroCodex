export default defineNuxtRouteMiddleware(async (to) => {
  const { tenant, fetchTenant } = useTenant();

  if (!tenant.value.slug || (tenant.value.slug === "portal" && tenant.value.pages.length <= 1)) {
    await fetchTenant();
  }

  const pageSlug = String(to.params.page ?? "").toLowerCase();
  const page = tenant.value.pages.find((item) => item.slug === pageSlug);

  if (!page) {
    return abortNavigation(createError({
      statusCode: 404,
      statusMessage: "Page Not Found"
    }));
  }
});