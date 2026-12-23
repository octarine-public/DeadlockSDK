// AUTO-GENERATED - do not edit.
/**
 * Escalating Exposure on an enemy: each of its stacks makes the spirit hits of the item's owner on
 * that enemy deal the item's `MagicIncreasePerStack` percent more. The owner's spirit damage adds
 * the stacks, up to `MaxStacks`.
 */
declare class modifier_escalating_exposure extends CasterAmpModifier {
	public GetAmplification(attacker: Entity, type: EDamageType): number
}
