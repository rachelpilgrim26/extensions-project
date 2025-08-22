import Switch from "react-switch";

export default function Toggle({ isOn: on, onToggle: change, switchId: id }) {
  return (
    <Switch
      checked={on}
      onChange={change}
      id={id}
      checkedIcon={false}
      uncheckedIcon={false}
      onColor="#d21616ff"
    />
  );
}
