angular.module("app").component("btn", {
  template: `
    <button style="--bg: {{$ctrl.variant}}">{{$ctrl.text}}</button>
  `,
  bindings: {
    text: "@",
    variant: "@",
    click: "@",
  },
});
