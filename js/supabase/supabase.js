(function () {
  "use strict";
  angular
    .module("app")
    .constant("SUPABASE_CONFIG", {
      URL: "https://stvzrzwafrulykxjvbwk.supabase.co",
      KEY: "sb_publishable_7anokGdUhidny_W6ddtMqA_qNCVsCib",
    })
    .factory("supabaseClient", [
      "SUPABASE_CONFIG",
      function (SUPABASE_CONFIG) {
        const client = window.supabase.createClient(
          SUPABASE_CONFIG.URL,
          SUPABASE_CONFIG.KEY,
        );
        console.log("✅ SUPABASE CONNECTED", !!client.from, client);
        return client;
      },
    ]);
})();
