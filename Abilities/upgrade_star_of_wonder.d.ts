// AUTO-GENERATED - do not edit.
/**
 * Star of Wonder: a pillar of starlight that comes down on an enemy hero and follows it for
 * `GetActiveDuration` seconds, dealing {@link GetDamagePerSecond} to every enemy within
 * {@link Radius} of it and revealing them. Where the hero dies, the star moves on to the nearest
 * enemy hero.
 */
declare class upgrade_star_of_wonder extends AreaItem {
	/** How far around the pillar enemies are hurt, with the spirit bonus the data scales it by. */
	public get Radius(): number
	/**
	 * What the pillar deals `target` a second while it stands in it: spirit damage through its
	 * resistance, before its barrier (`Ability.GetDealtDamage`). It comes in small hits every
	 * `TickRate` seconds, so no item that answers one heavy hit is counted.
	 */
	public GetDamagePerSecond(target: PlayerPawn): number
}
