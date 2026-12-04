angular.module("app").component("btn", {
  template: `
    <button
     style="--bg: {{$ctrl.variant}} ; color:{{$ctrl.color}}"
     class="btn"
     ng-class="{'full' : $ctrl.size == 'full'}">{{$ctrl.text}}</button>
  `,
  bindings: {
    text: "@",
    variant: "@",
    click: "&",
    size: "@",
    color: "@",
  },
  controller: function () {
    console.log("Button Component Initialized");
  },
});
