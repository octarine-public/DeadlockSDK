// AUTO-GENERATED - do not edit.
/**
 * A neutral camp, which the SDK builds from the map's `info_neutral_trooper_camp` entries while
 * their world layer is shown; the server does not network it. Its `Name` is the camp's entry in
 * the misc data, such as `neutral_camp_weak`, and vault camps are left out.
 */
declare class NeutralTrooperCamp extends Entity {
	/** The camp's `subclass_name` in the map data, which its `Name` is as well. */
	public SubclassName: string
	/** The camp's tier, as {@link SetInternalType} reads it from the camp's name. */
	public Type: ENeutralNPCType
	/** Where the map data places the camp. */
	public OriginPosition: Vector3
	/** Always true. */
	public get IsAlive(): boolean
	/**
	 * Seconds until the camp spawns next, by the match clock (`GameRules.GameTime`); 0 while its
	 * creeps stand and while no match runs. The server tells every player the time of every camp,
	 * so one the enemy cleared out of sight counts down as well.
	 */
	public get RemainingSpawn(): number
	/**
	 * Souls each creep of the camp is worth when it dies now, before any share between heroes:
	 * every creep of a tier is worth the same, and it grows with each full minute of the match
	 * (`GameRules.NeutralReward`). 0 for the Mid Boss's camp.
	 * @example
	 * for (const camp of EntityManager.GetEntitiesByClass(NeutralTrooperCamp)) {
	 * 	console.log(camp.Name, camp.CreepReward, camp.RemainingSpawn)
	 * }
	 */
	public get CreepReward(): number
	/**
	 * The tier a camp name stands for: `neutral_camp_weak` gives `NEUTRAL_NPC_WEAK`, `_medium`
	 * `NEUTRAL_NPC_NORMAL`, `_strong` `NEUTRAL_NPC_STRONG`, `_midboss` `NEUTRAL_SUPER` and
	 * `_vaults` `NEUTRAL_VAULT`; any other name `NEUTRAL_INVALID`. The practice maps end the same
	 * names in `_herotest`, which changes no tier. It sets nothing.
	 */
	public SetInternalType(name: string): ENeutralNPCType.NEUTRAL_INVALID | ENeutralNPCType.NEUTRAL_NPC_WEAK | ENeutralNPCType.NEUTRAL_NPC_NORMAL | ENeutralNPCType.NEUTRAL_NPC_STRONG | ENeutralNPCType.NEUTRAL_SUPER | ENeutralNPCType.NEUTRAL_VAULT
}
