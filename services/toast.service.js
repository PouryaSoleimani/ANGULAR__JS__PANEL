(function () {
  'use strict';
  angular.module('app').service('ToastService', [
    '$timeout',
    function ($timeout) {
      var toast = document.querySelector('#TOAST');
      this.showToast = function () {
        if (!toast) return;
        toast.classList.add('show');
        $timeout(function () {
          toast.classList.remove('show');
        }, 1500)
      }
    }])
})()