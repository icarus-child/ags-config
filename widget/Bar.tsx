import app from "ags/gtk4/app"
import Gdk from "gi://Gdk?version=4.0"
import Astal from "gi://Astal?version=4.0"
import { createPoll } from "ags/time"

const time = createPoll("", 5000, 'date +"%R %d"')

export default function Bar(gdkmonitor: Gdk.Monitor) {
  const { BOTTOM, LEFT } = Astal.WindowAnchor

  return (
    <window
      visible
      cssClasses={["Bar"]}
      gdkmonitor={gdkmonitor}
      //exclusivity={Astal.Exclusivity.EXCLUSIVE}
      anchor={BOTTOM | LEFT}
      application={app}
    >
      <box cssName="centerbox">
        <label cssName="time" label={time} />
      </box>
    </window>
  )
}
