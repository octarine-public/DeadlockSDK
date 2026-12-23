// AUTO-GENERATED - do not edit.
/**
 * A modifier's live amount of one modifier value, read each time `ModifierManager` adds the value
 * up: the amount, and `true` to leave it out. `ability` is the one the value is read for, where it
 * is read for one.
 */
type ModifierHandlerValue = (ability?: Ability) => [number, boolean]
/**
 * The modifier values a modifier gives its wearer, each with the handler that reads its amount.
 * A `Modifier` registers it with its parent's `ModifierManager` while it is on the parent.
 */
type ModifierMapFieldHandler = Map<EModifierValue, ModifierHandlerValue>
/**
 * A hero's stats with what its items, boons and the modifiers it wears add, as
 * `PlayerPawn.ModifierManager` holds them: spirit and weapon power, resistances, and any other
 * stat through {@link GetBonusStat}.
 */
declare class ModifierManager {
	/** The hero whose stats it counts. */
	public readonly Owner: PlayerPawn
	/** The hero's spirit power with every bonus: {@link GetBonusStat} of `ETechPower` from 0. */
	public get Spirit(): number
	/** The hero's weapon power with every bonus: {@link GetBonusStat} of `EWeaponPower` from 0. */
	public get WeaponPower(): number
	/** How many boons the hero has: one for each level past the first, at most 35. */
	public get Boons(): number
	/**
	 * How much shorter a debuff lasts on the hero, in percent: its own base (`EDebuffResist` in
	 * `UnitStore.StartingStats`, Mina's -8) and what its items and modifiers give, each on what
	 * the others leave. Below zero a debuff lasts longer. `Ability.GetDuration` takes it off.
	 */
	public get DebuffResist(): number
	/**
	 * The multiplier on a hit of `type` the hero lands on `target`, before what `target` wears or
	 * resists: one plus every percent that changes all the hero's damage or its damage to `target`
	 * alone (`Ability.GetDamageBonus`, `Modifier.GetDamageBonus`), each on what the others leave.
	 * On a spirit hit times what changes its spirit damage, counted the same way and never a cut
	 * while the hero is status immune (`Entity.IsStatusImmune`). `ability` is the one that hits:
	 * with it, what raises its hits alone counts too.
	 * @example
	 * const scale = manager.GetDamageDealtScale(target, EDamageType.Spirit)
	 */
	public GetDamageDealtScale(target: PlayerPawn, type: EDamageType, ability?: Ability): number
	/**
	 * The multiplier on a hit of `type` that `attacker` lands on the unit, before the unit's
	 * resistance: one plus every incoming damage increase the unit wears, each on what the others
	 * leave - the ones that count for everyone, a parried attacker's 25 %, the ones on bullets or
	 * on spirit alone, and the ones that count for `attacker` (`Modifier.GetAmplification`), as
	 * Lady Geist's Malice does for her hits. 75 % of Malice beside the parry's 25 % make 1.8125.
	 * They raise pure damage only where its ability asks for it, as both of Venator's do.
	 * @example
	 * const scale = target.ModifierManager.GetDamageTakenScale(LocalPlayer?.Hero, EDamageType.Spirit)
	 */
	public GetDamageTakenScale(attacker: Nullable<Entity>, type: EDamageType): number
	/**
	 * The share of a hit past the unit's resistance and barrier that its damage reductions leave,
	 * whatever the hit's kind: one less `MODIFIER_VALUE_ALL_DAMAGE_TAKEN_REDUCTION`, each source on
	 * what the others leave - 0.85 beside the banner of an ally's Rule, Ratannia! -, times what
	 * each modifier it wears leaves of a hit of `source` (`Modifier.GetIncomingScale`).
	 * @example
	 * const left = target.ModifierManager.GetDamageLeftScale(ability)
	 */
	public GetDamageLeftScale(source?: Nullable<Ability>): number
	/**
	 * The share of an execute by `source` that gets through to the unit. Its barrier, resistance
	 * and damage reductions take nothing off one, only what cuts every hit after them
	 * (`Modifier.GetIncomingScale`): none gets through Vyper's stone, 0.3 the curse of Itani Lo
	 * Sahn, 1 on any other unit.
	 */
	public GetExecuteLeftScale(source?: Nullable<Ability>): number
	/**
	 * Bonuses for `stat` applied over `base`, so percent modifiers scale the base too:
	 * {@link GetBonusFlat} times one plus {@link GetBonusPercent}. With `ability`, what the hero's
	 * items give that ability alone counts too: the ones imbued on it, and, for an ability with
	 * charges, the ones that raise such abilities. The spirit power of an ability Nutcracker is
	 * imbued on is the hero's weapon damage percent instead, except where that percent is itself
	 * being counted.
	 */
	public GetBonusStat(stat: EStatsType, base?: number, ability?: Ability): number
	/**
	 * `base` plus every flat bonus to `stat`: the items', the modifiers', the boons' and what the
	 * hero's data grows it by with another stat (`UnitStore.ScalingStats`) - Vindicta's bullet
	 * damage by 0.022 for each point of spirit power. Spirit power counts what the owner's
	 * abilities switch on (`Ability.SpiritBonus`). With `ability`, what the hero's items give that
	 * ability alone counts too. While the hero is status immune (`Entity.IsStatusImmune`) no
	 * modifier takes spirit or weapon power from it.
	 */
	public GetBonusFlat(stat: EStatsType, base?: number, ability?: Ability): number
	/**
	 * Every percent bonus to `stat` the items and modifiers give, put together as the game does it.
	 * Weapon damage, melee damage (with half the weapon damage percent), a charged dash's reach,
	 * healing and bullet velocity (with `Ability.BulletSpeedBonus`) add up: 60 and 200 make 260 %.
	 * Every other stat's fold ({@link GetFoldedPercent}): 30 and 40 make 58 %. With `ability`, what
	 * the hero's items give that ability alone counts too.
	 */
	public GetBonusPercent(stat: EStatsType, ability?: Ability): number
	/**
	 * The weapon damage percent the owner's items add against a target `distance` world units
	 * away, each by its own reach: Close Quarters' below the distance it reaches, Long Range's and
	 * Sharpshooter's from their minimum on. The game measures this distance between the two
	 * heroes' positions, not along the bullet.
	 */
	public GetRangeBonus(distance: number): number
	/**
	 * The weapon damage percent the owner's abilities and items add against `target` by the
	 * target's state, each one's `Ability.GetWeaponDamageBonus` summed: Opening Rounds' against a
	 * target above its health threshold. It counts for gun bullets, the abilities that deal weapon
	 * damage and Kinetic Carbine's shot.
	 */
	public GetTargetBonus(target: PlayerPawn): number
	/**
	 * The hero's resistance in percent to damage of `type`: to spirit damage, to bullets, or to
	 * melee, which its bullet and melee resistance take together ({@link GetResist}). 0 for pure
	 * damage, which nothing resists.
	 * @example
	 * const left = 1 - target.ModifierManager.GetDamageResist(EDamageType.Melee) / 100
	 */
	public GetDamageResist(type: EDamageType): number
	/**
	 * The hero's resistance in percent by its stat - `ETechArmorDamageReduction`,
	 * `EBulletArmorDamageReduction` or `EMeleeResist`: the items', the modifiers', the boons' and
	 * the hero's own, each on what the others leave (20 and 40 make 52), less the reductions it
	 * wears, stacked the same way. A base below zero, as Pocket's -15, counts as a reduction. Below
	 * zero the resistance amplifies the damage.
	 */
	public GetResist(stat: EStatsType): number
	/**
	 * `value` added up over every modifier on the hero that registers it
	 * (`ModifierMapFieldHandler`), leaving out an amount its handler flags; 0 where none does.
	 */
	public GetRegistered(value: EModifierValue): number
	/**
	 * The share `value` leaves the hero with: every modifier that registers it takes its percent
	 * off what the others leave, or adds it on, leaving out an amount its handler flags. -10 and
	 * -40 make 0.54, where added up they would make 0.5; 1 where none registers it. The game
	 * stacks the gravity a hero's gun and its items change this way.
	 */
	public GetRegisteredScale(value: EModifierValue): number
	/**
	 * The percent `value` is changed by altogether, the way the game counts most of its percents:
	 * every increase the hero's abilities and items give for good and the modifiers on it register,
	 * each on what the others leave, less the decreases counted the same way. 25 and 40 make 55,
	 * and 35 beside a -20; a damage amp of 100 or more counts whole, and -100 is the least. With
	 * `ability`, what the hero's items give that ability alone counts too.
	 */
	public GetFoldedPercent(value: EModifierValue, ability?: Ability): number
	/**
	 * The most any one source gives the hero of `value`: an ability or item that gives it for
	 * good (`AbilityStore.ProvidedProperties`), under the upgrades it holds, or a modifier on the
	 * hero that registers it, leaving out an amount its handler flags; 0 where none gives it.
	 * The game counts air control this way: Celeste's gun gives 44 percent and Magic Carpet 25,
	 * and with both she has 44.
	 */
	public GetHighest(value: EModifierValue): number
	/**
	 * What the hero's items give `ability` alone of `value`, added up: each item imbued on it
	 * (`AbilityStore.ImbuedProperties`), under the upgrades the item holds. An item imbued on no
	 * ability gives it to every one.
	 * @example
	 * const range = manager.GetImbued(EModifierValue.MODIFIER_VALUE_TECH_RANGE_PERCENT, ability)
	 */
	public GetImbued(value: EModifierValue, ability: Ability): number
	/**
	 * Registers each handler of `declared` when `isCreate`, and removes them otherwise; nothing
	 * for `undefined`. A `Modifier` calls it as it lands on the hero and as it leaves.
	 */
	public AddOrRemoveInternal(declared: Nullable<ModifierMapFieldHandler>, isCreate: boolean): void
	/**
	 * The share of the time between two charges the hero's items leave, each on what the others
	 * leave: 0.7 with Rapid Recharge's 30 %. `Ability.TimeBetweenCharges` counts it.
	 */
	public get TimeBetweenChargesScale(): number
	/**
	 * What the hero's abilities give `stat` for abilities with charges alone
	 * (`AbilityStore.ChargedOnlyStats`), each property at its upgraded value. {@link GetBonusFlat}
	 * adds it for an ability the game counts among those with charges (`AbilityStore.HasCharges`).
	 */
	public GetChargedAbilityStat(stat: EStatsType): number
	/**
	 * Recounts what the owner's abilities and items give it for good
	 * (`AbilityStore.ProvidedProperties`) or to the ability they are imbued on
	 * (`AbilityStore.ImbuedProperties`), each property under the upgrades its ability holds
	 * (`Ability.GetUpgradedProperty`): an item's enhancement and corruption count, as a hero
	 * ability's bought tiers do. An item bought out of this client's sight counts from the purchase
	 * on. Runs whenever the owner's abilities or their upgrades change.
	 */
	public RebuildItemStats(): void
}
