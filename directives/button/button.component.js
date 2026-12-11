angular.module("app").component("btn", {
  template: `
    <button
      class="btn"
      ng-class="$ctrl.className"
    >
      <i ng-if="$ctrl.icon" class="{{$ctrl.icon}}"></i>
      {{$ctrl.text}}
    </button>
  `,
  bindings: {
    text: "@",
    icon: "@",
    click: "&",
    size: "@",
    rounded: "@",
    className: "@"
  },
  controller: function () {
    var $ctrl = this;
    $ctrl.$onInit = function () {
      console.log("className:", $ctrl.className);
    };
    console.log("Button Component Initialized");
  },
});