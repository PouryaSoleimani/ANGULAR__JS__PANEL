angular.module("app").service("UsersService", function (supabaseClient, UsersGlobal) {
  this.getAllUsers = async function () {
    try {
      const { data, error } = await supabaseClient
        .from("Users")
        .select("*")
        .order('id');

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
      const newData = await this.getAllUsers()
      console.log({ newData })
      UsersGlobal.setUsers(newData);
      return newData
    } catch (error) {
      console.warn("ERROR IN CATCH:", error);
    }
  };

  this.deleteUser = async function (id) {
    try {
      const { data, error } = await supabaseClient
        .from("Users")
        .delete()
        .eq("id", +id)
        .select("*");

      if (error) {
        console.error('delete user error:', error)
      }

      if (!data || data.length === 0) {
        console.warn("No users Deleted", { id, data });
        return;
      }

      console.log('user deleted:', id, data, error)
      return data
    } catch (error) {
      console.error('catched error:', error)
    }
  };

  this.editUser = async function (user) {
    try {
      const { data, error } = await supabaseClient
        .from('Users')
        .update({
          username: user.username,
          password: user.password
        })
        .eq('id', user.id)
        .select();

      if (error) {
        console.error('EDIT USER ERROR:', error)
      }

      console.log("EDIT USER SUCCESS")
      return data;

    } catch (error) {
      console.log('EDIT USER CACHED ERROR', error)
    }
  }
});
