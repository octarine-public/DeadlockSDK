// AUTO-GENERATED - do not edit.
/**
 * The match's game rules (`CCitadelGameRulesProxy`): its stage, mode, clock and pauses, the
 * minimap bounds and what is known of the Mid Boss, the Rejuvenator and the Rift. `GameRules`
 * holds the one that exists.
 */
declare class CGameRules extends Entity {
	/**
	 * `GameState.RawGameTime`, copied here on every server tick: the game clock in seconds, which
	 * stands still during a pause.
	 */
	public RawGameTime: number
	/**
	 * The match's id, as `GameCoordinator.CommendPlayerFromMatch` and `ReportPlayerFromMatch`
	 * take it; 0n until the server sends it.
	 */
	public readonly MatchID: bigint
	/** Whether the match is paused; `GameState.RawGameTime` stands still while it is. */
	public readonly IsPaused: boolean
	/** Server ticks the match has spent paused; `GameState.CurrentGameTick` leaves them out. */
	public readonly TotalPausedTicks: number
	/**
	 * The server tick the pause began at. While {@link IsPaused}, `GameState.CurrentGameTick`
	 * stands at this tick less {@link TotalPausedTicks}.
	 */
	public readonly PauseStartTick: number
	/**
	 * The kind of match: unranked, ranked, a private lobby, a bot match and others; `Invalid`
	 * until the server sends it.
	 */
	public readonly MatchMode: ECitadelMatchMode
	/**
	 * The stage the match is at, such as `HeroSelection`, `GameInProgress` or `PostGame`;
	 * `Invalid` until the server sends it.
	 */
	public readonly GameState: EGameState
	/** The game mode, such as `Normal` or `StreetBrawl`; `Invalid` until the server sends it. */
	public readonly GameMode: ECitadelGameMode
	/** The number of spectators the server counts for the match. */
	public readonly SpectatorCount: number
	/**
	 * When the match clock started, in seconds on the `GameState.RawGameTime` clock;
	 * {@link GameTime} counts from it.
	 */
	public readonly GameStartTime: number
	/** The team the server names for the pause; `Team.None` until it sends one. */
	public readonly PauseTeam: Team
	/** Whether the server flags the match as safe to abandon. */
	public readonly MatchSafeToAbandon: boolean
	/**
	 * Rejuvenator credits Amber has left to spend: a crystal it takes adds one, a hero brought back
	 * spends one, and what is left lapses at {@link AmberRejuvExpireTime} or as the Mid Boss dies
	 * again. {@link RejuvCount} reads either side.
	 */
	public readonly AmberRejuvCount: number
	/** Rejuvenator credits Sapphire has left to spend, counted as {@link AmberRejuvCount} is. */
	public readonly SapphireRejuvCount: number
	/**
	 * Raw game time Amber's Rejuvenator runs out at, set as it takes a crystal with no credits left
	 * to spend: in the past once it has run out, 0 before that side takes any.
	 * {@link RejuvExpireTime} reads either side.
	 */
	public readonly AmberRejuvExpireTime: number
	/** Raw game time Sapphire's Rejuvenator runs out at, kept as {@link AmberRejuvExpireTime} is. */
	public readonly SapphireRejuvExpireTime: number
	/** How many times the Mid Boss has been killed this match. */
	public readonly MidBossKills: number
	/**
	 * When the Mid Boss stands again after its last kill, in seconds on the match clock
	 * ({@link GameTime}); in the past while it stands.
	 */
	public readonly NextMidBossSpawnTime: number
	/**
	 * Raw game time the open Rift gives itself up at, or the engine's largest float while it has
	 * no deadline.
	 */
	public readonly KothGiveUpTime: number
	/** Raw game time the Rift that stands now opened at; 0 between Rifts. */
	public readonly KothCashInStartedTime: number
	/** Raw game time the last Rift was cashed in at; 0 while none has been. */
	public readonly KothScoringTime: number
	/**
	 * The side the open Rift favours for being behind in souls; `Team.None` between Rifts and while
	 * it favours neither.
	 */
	public KothTrailingTeam: Team
	/**
	 * Souls per hero that {@link KothTrailingTeam} gets on top of the reward when it takes the open
	 * Rift; 0 while the Rift favours neither side.
	 */
	public readonly KothTrailingBonusGold: number
	/**
	 * The low corner of the area the minimap covers, as the game rules network it; invalid until
	 * they do. A change emits `MinimapSizeChanged`.
	 */
	public readonly MinimapMins: Vector3
	/**
	 * The high corner of the area the minimap covers, as the game rules network it; invalid until
	 * they do. A change emits `MinimapSizeChanged`.
	 */
	public readonly MinimapMaxs: Vector3
	/**
	 * The entity the game rules name as Amber's tower; `undefined` when they name none or that
	 * entity is not on this client.
	 */
	public get TowerAmber(): Nullable<Entity>
	/**
	 * The entity the game rules name as Sapphire's tower; `undefined` when they name none or that
	 * entity is not on this client.
	 */
	public get TowerSapphire(): Nullable<Entity>
	/** Always true; {@link IsGameInProgress} tells whether the match is running. */
	public get IsInGame(): boolean
	/**
	 * The Rejuvenator credits a side has left to spend, each of which brings one hero back; 0 for a
	 * team that does not play.
	 *
	 * @example
	 * const credits = GameRules?.RejuvCount(Team.Amber) ?? 0
	 */
	public RejuvCount(team: Team): number
	/**
	 * Raw game time a side's Rejuvenator runs out at: in the past once it has, 0 before that side
	 * takes any and for a team that does not play.
	 *
	 * @example
	 * const left = (GameRules?.RejuvExpireTime(Team.Amber) ?? 0) - GameState.RawGameTime
	 */
	public RejuvExpireTime(team: Team): number
	/**
	 * Whether the match itself is running, as opposed to a hero select, an intro or a scoreboard.
	 * Read it here rather than comparing {@link GameState} outside: EGameState is a const enum and
	 * leaves nothing behind for a consumer bundle to compare against.
	 */
	public get IsGameInProgress(): boolean
	/**
	 * Seconds on the match clock: {@link RawGameTime} less {@link GameStartTime}, standing still
	 * during a pause.
	 */
	public get GameTime(): number
	/**
	 * Souls a neutral with the data `unit` is worth when it dies now, before any share between
	 * heroes: `UnitStore.GoldReward`, grown by `GoldRewardGrowth` percent of it with each full
	 * minute on the match clock. 0 in Street Brawl, where neutrals pay nothing.
	 * @example
	 * const store = UnitStore.GetUintStoreByName("neutral_trooper_strong")
	 * const souls = store && GameRules?.NeutralReward(store)
	 */
	public NeutralReward(unit: UnitStore): number
}
