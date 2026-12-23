// AUTO-GENERATED - do not edit.
/**
 * Rolling Snowball: a snowball that rolls along the ground where its owner aims, through the
 * enemies in its way. It grows as it rolls and with every enemy it hits: the further it has come,
 * the wider it is ({@link GetRadiusAt}) and the more it deals ({@link GetDamageAt}). Each enemy it
 * rolls over is hit once, slowed and knocked away.
 */
declare class upgrade_rolling_snowball extends Item {
	/**
	 * How far from its centre the snowball hits once it has rolled `distance`, in world units;
	 * `hits` counts the enemies it has hit before.
	 */
	public GetRadiusAt(distance: number, hits?: number): number
	/**
	 * What the snowball deals an enemy it meets once it has rolled `distance`, before resistance;
	 * `hits` counts the enemies it has hit before. It deals its most from `FullStrengthDistance` on.
	 */
	public GetDamageAt(distance: number, hits?: number): number
	/**
	 * {@link GetDamageAt} at `options.distance`, its least where that is left out, unless
	 * `options.propName` names a property to take the damage from.
	 */
	public GetAbilityDamage(options?: IDamageOptions): number
	/**
	 * What the snowball takes off `target`'s health when it rolls straight to it and hits nobody
	 * before: the owner's distance to the target, unless `options.distance`. Without a target,
	 * {@link GetAbilityDamage}.
	 */
	public GetDamage(target: Nullable<PlayerPawn>, options?: IDamageOptions): number
}
