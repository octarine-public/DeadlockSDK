// AUTO-GENERATED - do not edit.
/**
 * The debuff Lady Geist's Malice puts on a unit its shards hit. Her hits on the unit deal the
 * ability's `VulnerabilityPerStack` percent more for every shard stuck in it, its `StackCount`;
 * nobody else's hits grow. It slows the unit too, by `MoveSpeedPenaltyPerStack` percent for every
 * shard, and that fades to `MinSlowAmount` over `SlowDuration` from the last hit.
 */
declare class modifier_blood_shard_debuff extends SlowModifier {
	public GetAmplification(attacker: Entity, _type: EDamageType): number
}
