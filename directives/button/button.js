angular.module('app').component('btn', {
  template: `
    <button class="{{$ctrl.variant}}">{{$ctrl.text}}</button>
  `,
  bindings: {
    text: '@',
    variant: '@'
  }
});