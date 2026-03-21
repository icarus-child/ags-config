import app from "ags/gtk4/app";
import style from "./style.scss";
import Bar from "./widget/Bar";

app.start({
  css: style,
  main() {
    for (let i of app.get_monitors()) {
      //if (i.is_valid()) {
      //  if (i.get_connector() == "DP-1") {
      //    Bar(i);
      //  } else {
      //  }
      //}
      Bar(i);
    }
  },
});
