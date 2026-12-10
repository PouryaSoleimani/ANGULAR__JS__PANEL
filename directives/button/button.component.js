angular.module("app").component("btn", {
  template: `
    <button
     style="--bg: {{$ctrl.variant}} ; color:{{$ctrl.color}}"
     class="btn"
     ng-class="{'full' : $ctrl.size == 'full'}"
     >
     <i ng-if="$ctrl.icon" class="{{$ctrl.icon}}"></i>
     {{$ctrl.text}}
     </button>
  `,
  bindings: {
    text: "@",
    variant: "@",
    icon: "@",
    click: "&",
    size: "@",
    color: "@",
  },
  controller: function () {
    console.log("Button Component Initialized");
  },
});
