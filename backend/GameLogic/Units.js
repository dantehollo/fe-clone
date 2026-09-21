class BodyPart {
    constructor(name, hitPoints, hitChance) {
        this.name = name;
        this.hitPoints = hitPoints;
        this.hitChance = hitChance;
    }

    get Name() {
        return this.name;
    }

    set Name(val) {
        this.name = val;
    }

    get HitPoints() {
        return this.hitPoints;
    }

    set HitPoints(val) {
        this.hitPoints = val;
    }

    get HitChance() {
        return this.hitChance;
    }

    set HitChance(val) {
        this.hitChance = val;
    }

    get EquipedArmor() {
        return this.equipedArmor;
    }

    set EquipedArmor(val) {
        this.equipedArmor = val;
    }
}

class Arm extends BodyPart {
    constructor(name, hitPoints, hitChance, equipedArmor, equipedWeapon) {
        super(name, hitPoints, hitChance, equipedArmor);
        this.equipedWeapon = equipedWeapon;
    }

    get EquipedWeapon() {
        return this.equipedWeapon;
    }

    set EquipedWeapon(val) {
        this.equipedWeapon = val;
    }
}

class StatsBlock {
    constructor(strength, endurance, agility, speed, inteligence, knowledge, skill, luck) {
        // contributes greatly to carry load and blunt damage, minorly to max health values and axes
        this.strength = strength;
        // contributes greatly to max health, minorly to movement and carry load
        this.endurance = endurance;
        // contributes greatly to evasion and cutting damage, minorly to max movement
        this.agility = agility;
        // contributes greatly to max movement, minorly to evasion
        this.speed = speed;
        // contributes greatly to learning rate of new spells, minorly to spell damage and new skill learning rate
        this.inteligence = inteligence;
        // contributes greatly to decreasing health consumption when using magic, minorly to learning spells and skills
        this.knowledge = knowledge;
        // constributes greatly to learning new skills, minorly to crit chance and all damage values
        this.skill = skill;
        // contributes greatly to crit chance and evasion, minorly to everything else
        this.luck = luck;
    }

    get Strength() {
        return this.strength;
    }

    set Strength(val) {
        this.strength = val;
    }

    get Endurance() {
        return this.endurance;
    }

    set Endurance(val) {
        this.endurance = val;
    }
    
    get Agility() {
        return this.agility;
    }

    set Agility(val) {
        this.agility = val;
    }
    
    get Speed() {
        return this.speed;
    }

    set Speed(val) {
        this.speed = val;
    }
    
    get Inteligence() {
        return this.inteligence;
    }

    set Inteligence(val) {
        this.inteligence = val;
    }
    
    get Knowledge() {
        return this.knowledge;
    }

    set Knowledge(val) {
        this.knowledge = val;
    }
    
    get Skill() {
        return this.skill;
    }

    set Skill(val) {
        this.skill = val;
    }
    
    get Luck() {
        return this.luck;
    }

    set Luck(val) {
        this.luck = val;
    }
}

// Holds learned spells and available skills 
class SkillsBlock {
    constructor(skillsArr) {
        this.skills = skillsArr;
    }

    get Skills() {
        return this.skills;
    }

    set Skills(val) {
        this.skills = val
    }

    AddSkill(newSkill) {
        this.skills[this.skills.length] = newSkill;
    }
}

// Holds traits that modify unit abilities 
class TraitsBlock {
    constructor(traitsArr) {
        this.traits = traitsArr;
    }

    get Traits() {
        return this.traits;
    }

    set Traits(val) {
        this.traits = val
    }

    AddTrait(newTrait) {
        this.trait[this.trait.length] = newTrait;
    }

    RemoveTrait(trait) {
        Traits(this.traits.filter(n => n !== trait))
    }
}

class ConditionsBlock {
    constructor(conditionsArr) {
        this.conditions = conditionsArr
    }

    get Conditions() {
        return this.conditions
    }

    set Conditions(val) {
        this.conditions = val
    }

    AddCondition(newCondition) {
        this.conditions[this.conditions.length] = newCondition;
    }

    RemoveTrait(newCondition) {
        Conditions(this.conditions.filter(n => n !== newCondition))
    }
}

class Level {

}

class Unit {
    constructor(name, body, level, exp, stats, traits, skills, conditions, maxMovement, visionRange) {
        // unique identifier
        this.id = Math.random().toString(36);
        // name of the unit
        this.name = name;
        // level of unit
        this.level = level;
        // experience currently held by unit
        this.exp = exp
        // the number and types of strikable parts 
        this.body = body;
        // stats are the core numeric drivers that every unit possess
        this.stats = stats;
        // traits are unique, permanent attributes 
        this.traits = traits;
        // skills are the core proficencies of a unit
        this.skills = skills;
        // conditions are buffs and debuffs, usually temporary status modifiers
        this.conditions = conditions;
        // how many spaces can a unit move
        this.maxMovement = maxMovement;
        // how many spaces out can the unit see
        this.visionRange = visionRange;
        // how likely the unit is to dodge an attack
        this.evasion = Math.round((this.stats.Agility() + this.stats.Speed()/2 + GetLuckRange(this.stats.Luck()) - GetTotalGearWeight()) * .01)
        // how likely the unit is to score a critical hit
        this.critChance = Math.round(this.stats.Skill() + GetLuckRange(this.stats.Luck()) * .01)
        // how much health magic costs
        this.magicConsumptionRate = 1 - this.stats.Knowledge() * .01
    }

    get GetId() {
        return this.id;
    }

    get GetName() {
        return this.name;
    }

    set SetName(val) {
        this.name = val;
    }

    get GetBody() {
        return this.body;
    }

    set SetBody(val) {
        this.body = val;
    }

    get GetStats() {
        return this.stats;
    }

    set SetStats(val) {
        this.stats = val;
    }

    get GetTraits() {
        return this.traits;
    }

    set SetTraits(val) {
        this.traits = val;
    }

    get GetSkills() {
        return this.skills;
    }

    set SetSkills(val) {
        this.skills = val;
    }

    get GetConditions() {
        return this.conditions;
    }

    set SetConditions(val) {
        this.conditions = val;
    }

    get GetMaxMovement() {
        return this.maxMovement;
    }

    set SetMaxMovement(val) {
        this.maxMovement = val;
    }

    get GetEvasion() {
        return this.evasion;
    }

    get GetCritChance() {
        return this.critChance;
    }

    get GetMagicConsupmtionRate() {
        return this.magicConsumptionRate;
    }
}

class BasicHuman extends Unit {
    // Set Skills
    constructor(name, body, level, exp, stats, traits, skills, conditions, maxMovement) {
        super(name, body, level, exp, stats, traits, skills, conditions, maxMovement)
    
        this.SetBody({
            Head: new BodyPart(100, 0.75),
            Torso: new BodyPart(125, 1),
            RightArm: new Arm(100, 0.9),
            LeftArm: new Arm(100, 0.9),
            RightLeg: new BodyPart(100, 0.9),
            LeftLeg: new BodyPart(100, 0.9)
        })

        this.SetStats(new StatsBlock(15, 12, 10, 10, 10, 10, 13, 10))

        this.SetTraits(new TraitsBlock([]))

        this.SetSkills(new SkillsBlock([]))

        this.SetConditions(new ConditionsBlock([]))

        this.SetMaxMovement(5)
    }
}

class BasicFullElf extends Unit {
    // Set Skills
    constructor(name, body, level, exp, stats, traits, skills, conditions, maxMovement) {
        super(name, body, level, exp, stats, traits, skills, conditions, maxMovement)
    
        this.SetBody({
            Head: new BodyPart(100, 0.75),
            Torso: new BodyPart(125, 1),
            RightArm: new Arm(100, 0.9),
            LeftArm: new Arm(100, 0.9),
            RightLeg: new BodyPart(100, 0.9),
            LeftLeg: new BodyPart(100, 0.9)
        })

        this.SetStats(new StatsBlock(8, 8, 12, 12, 15, 12, 10, 10))

        this.SetTraits(new TraitsBlock([]))

        this.SetSkills(new SkillsBlock([]))

        this.SetConditions(new ConditionsBlock([]))

        this.SetMaxMovement(5)
    }
}

class BasicFireElf extends Unit {
    // Set Skills
    constructor(name, body, level, exp, stats, traits, skills, conditions, maxMovement) {
        super(name, body, level, exp, stats, traits, skills, conditions, maxMovement)
    
        this.SetBody({
            Head: new BodyPart(100, 0.75),
            Torso: new BodyPart(125, 1),
            RightArm: new Arm(100, 0.9),
            LeftArm: new Arm(100, 0.9),
            RightLeg: new BodyPart(100, 0.9),
            LeftLeg: new BodyPart(100, 0.9)
        })

        this.SetStats(new StatsBlock(8, 10, 15, 15, 8, 8, 12, 15))

        this.SetTraits(new TraitsBlock([]))

        this.SetSkills(new SkillsBlock([]))

        this.SetConditions(new ConditionsBlock([]))

        this.SetMaxMovement(5)
    }
}