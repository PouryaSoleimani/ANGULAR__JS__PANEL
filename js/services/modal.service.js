angular.module('app').service('ModalService', function (
  $rootScope,
  $compile,
  $templateRequest,
  $document,
  $q
) {
  var currentModal = null;

  function destroyModal(modal) {
    if (modal.element) {
      modal.element.remove();
    }

    modal.scope.$destroy();
  }

  this.open = function (templateUrl, data = {}) {
    if (currentModal) {
      this.close();
    }

    var modal = {
      scope: $rootScope.$new(),
      element: null,
      deferred: $q.defer()
    }

    currentModal = modal;
    modal.scope.modalData = data;


    modal.scope.closeModal = function (result) {
      this.closeModal = null;
      if (currentModal == modal) {
        this.close(result)
      }
    }.bind(this)
  }
})