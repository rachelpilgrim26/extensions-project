import Toggle from "./Toggle.jsx";
import Button from "./Button.jsx";

export default function Card({ item, onRemove: remove, onToggle: toggle }) {
  return (
    <div className="card" data-testid={`card-${item.id}`}>
      <div className="card-left">
        <img src={item.logo} alt={`${item.name} logo`} className="card-logo" />
      </div>

      <div className="card-middle">
        <h3 className="card-title">{item.name}</h3>
        <p className="card-desc">{item.description}</p>

        <div className="card-actions">
          <Button kind="ghost" onPress={() => remove(item.id)}>
            Remove
          </Button>
          <Toggle
            isOn={item.isActive}
            onToggle={(next) => toggle(item.id, next)}
            switchId={`ext-${item.id}`}
          />
        </div>
      </div>
    </div>
  );
}
