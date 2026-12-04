angular.module("app").component("headerComponent", {
  templateUrl: "/directives/header/header.html",
  controller: function (ModalService, $scope, userInfos) {
    var $ctrl = this;
    $scope.userInfos = userInfos;
    $ctrl.showModal = function (modalID) {
      ModalService.open(modalID);
      console.log({ modalID });
    };
  },
});
