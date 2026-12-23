// AUTO-GENERATED - do not edit.
/**
 * A debuff under which every hit its caster lands on the unit wearing it deals some percent more,
 * whatever the hit's kind, and nobody else's does ({@link GetAmplification}).
 */
declare abstract class CasterAmpModifier extends Modifier {
	/** The ability's percent for hits of the debuff's own caster; 0 for anyone else's. */
	public GetAmplification(attacker: Entity, _type: EDamageType): number
}
