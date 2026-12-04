angular.module("app").component("headerComponent", {
  templateUrl: "/directives/header/header.html",
  controller: function (ModalService, $scope, userInfos) {
    var $ctrl = this;
    $scope.isUserLoggedIn = JSON.parse(localStorage.getItem("isUserLoggedIn"));
    $scope.userInfos = userInfos;
    $ctrl.showModal = function () {
      ModalService.open("login__modal");
    };
  },
});
