(function () {
  "use strict";
  var app = angular.module("app", ["ngRoute"]);

  app.constant("userInfos", {
    isUserLoggedIn: false,
    username: "",
  });

  app.constant("selectedUser", {
    username: '',
    password: ''
  })

  app.service("UsersGlobal", [
    "$rootScope",
    function ($rootScope) {
      this.users = [];

      this.setUsers = function (users) {
        this.users = users || [];
        if (!$rootScope.$$phase) {
          $rootScope.$apply();
        }
      };

      this.getUsers = function () { 
        return this.users;
      };
    },
  ]); 

  app.service("MeetingsGlobal", [
    "$rootScope",
    function ($rootScope) {
      this.meetings = [];

      this.setMeetings = function (meetings) {
        this.meetings = meetings || [];
        if (!$rootScope.$$phase) {
          $rootScope.$apply();
        }
      }

      this.getMeetings = function () {
        return this.meetings;
      }
    }]);

  app.config([
    "$routeProvider",
    "$locationProvider",
    function ($routeProvider, $locationProvider) {
      $locationProvider.hashPrefix("");
      $routeProvider
        .when("/login", {
          templateUrl: "/html/login.html",
          controller: "LoginController",
          guestOnly: true,
        })
        .when("/home", {
          templateUrl: "/html/home.html",
          controller: "HomeController",
          requireAuth: true,
          guestOnly: false,
        })
        .when("/users", {
          templateUrl: "/html/users.html",
          controller: "UsersController",
          requireAuth: true,
          guestOnly: false,
        })
        .when("/about", {
          templateUrl: "/html/about.html",
          controller: "AboutController",
          requireAuth: true,
          guestOnly: false,
        })
        .when("/blogs", {
          templateUrl: "/html/blogs.html",
          controller: "BlogsController",
          requireAuth: true,
          guestOnly: false,
        })
        .when('/meetings', {
          templateUrl: '/html/meetings.html',
          controller: "MeetingsController",
          requireAuth: true,
          guestOnly: false,
        })
        .otherwise({
          redirectTo: "/login",
        });
    },
  ]);

  app.run([
    "userInfos",
    "$rootScope",
    "$location",
    function (userInfos, $rootScope, $location) {
      var _userInfos = JSON.parse(localStorage.getItem("user_infos"));
      if (_userInfos) {
        console.log("APP.RUN", { userInfos });
        userInfos.isUserLoggedIn = _userInfos.isUserLoggedIn;
        userInfos.username = _userInfos.username;
      }

      $rootScope.$on("$routeChangeStart", function (next) {
        if (next.requireAuth && !userInfos.isUserLoggedIn) {
          $location.path("/login");
        }

        if (next.guestOnly && userInfos.isUserLoggedIn) {
          $location.path("/home");
        }
      });
    },
  ]);
})();
