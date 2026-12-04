angular.module("app").component("loginModal", {
  template: `
  <div class="modal__wrapper" id="login__modal">
    <div class="modal__content">
    <div class="modal__header">
    <button ng-click="$ctrl.closeModal()">CLOSE</button>
    </div>
    <div class="modal__body">
      BODY
    </div>
    </div>
  </div>
  `,

  controller: function (ModalService) {
    var $ctrl = this;
    $ctrl.closeModal = function () {
      ModalService.close("login__modal");
    };
  },
});
