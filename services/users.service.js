angular.module("app").service("UsersService", function (supabaseClient) {
  this.getAllUsers = async function () {
    try {
      const { data, error } = await supabaseClient.from("Users").select("*");
      if (error) {
        console.error("⛔ SUPABASE ERROR | GET ALL USERS:", error);
        return;
      }
      console.log("✅ ALL USERS DATA:", data);
      return data;
    } catch (error) {
      console.error("⛔ SUPABASE CATCH ERROR | GET ALL USERS:", error);
    }
  };

  this.insertUser = async function (userObject) {
    try {
      const { data, error } = await supabaseClient
        .from("Users")
        .insert([{ username: userObject.username, password: userObject.password }])
        .select();
      if (error) {
        console.error("insert user error:", error);
        return;
      }
      console.log("✅ Inserted User:", data);
      return data;
    } catch (error) {
      console.warn("ERROR IN CATCH:", error);
    }
  };

  this.deleteUser = async function ({ id } = userObject) {
    try {
      const { data, error } = await supabaseClient
        .from("Users")
        .delete()
        .eq("id", id)
        .select();

      if (error) {
        console.error('delete user error:', error)
      }

      console.log('user deleted:', userObject)
      return data
    } catch (error) {
      console.error('catched error:', error)
    }
  };
});
