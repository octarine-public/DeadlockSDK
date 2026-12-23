// AUTO-GENERATED - do not edit.
/**
 * A hero's own gravity, which its gun or an item keeps on it: it changes the share of the
 * world's gravity the hero falls with by {@link GravityChange} percent. The change is off while
 * the hero is catapulted or its movement abilities are silenced.
 * @example
 * const lighter = hero.Buffs.some(buff => buff instanceof modifier_hero_gravity && buff.GravityChange < 0)
 */
declare class modifier_hero_gravity extends GravityModifier {
	/**
	 * The percent the modifier's data changes its wearer's gravity by (`m_flGravityChange`):
	 * -25 on Celeste and Solomon, who fall with three quarters of the world's.
	 */
	public get GravityChange(): number
}
