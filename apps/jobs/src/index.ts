// Async infrastructure is activated per environment when a concrete job handler is configured.
export default {
  fetch() {
    return new Response(null, { status: 404 });
  },
} satisfies ExportedHandler;
