// AUTO-GENERATED - do not edit.
/**
 * A modifier that changes the share of the world's gravity its wearer falls with by
 * {@link GravityChange} percent, as `MODIFIER_VALUE_GRAVITY_SCALE`: Silver's Entangling Bola,
 * Metal Skin, Slowing Hex, Vortex Web, Santa's Suit, the lights of Christmas Snare, a knockdown,
 * Baba's ride on Granny Long Legs and her ground pound, all of which weigh their wearer down. The
 * pawn's own `GravityScale` stays what it was; `PlayerPawn.EffectiveGravityScale` counts both.
 * @example
 * const heavier = hero.Buffs.some(buff => buff instanceof GravityModifier && buff.GravityChange > 0)
 */
declare class GravityModifier extends Modifier {
	/**
	 * The percent the modifier changes its wearer's gravity by: its ability's `GravityScale`, 80
	 * on a hero in Santa's Suit, who falls with 1.8 times the world's.
	 */
	public get GravityChange(): number
}
