// AUTO-GENERATED - do not edit.
/**
 * To All A Good Night: every hero within {@link Radius} of its owner, friend, foe and the owner
 * alike, shoots and moves faster for `GetActiveDuration` seconds and gets a part of its ability
 * cooldowns back, then falls asleep for {@link SleepDuration}.
 */
declare class upgrade_to_all_a_good_night extends AreaItem {
	/** How far around its owner heroes are caught, with the spirit bonus the data scales it by. */
	public get Radius(): number
	/** It reaches as far as its radius around the owner. */
	public get Reach(): number
	/**
	 * Seconds each hero then sleeps, with the spirit duration bonus the data scales it by. No
	 * debuff resistance shortens it.
	 */
	public get SleepDuration(): number
}
