(function () {
  'use strict';
  angular.module('app').service('ToastService', [
    '$timeout', "$sce",
    function ($timeout, $sce) {
      var toast = document.querySelector('#TOAST');
      this.showToast = function (text) {
        if (!toast) return;
        toast.textContent = $sce.trustAsHtml(text);
        toast.classList.add('show');
        $timeout(function () {
          toast.classList.remove('show');
        }, 3000)
      }
    }])
})()