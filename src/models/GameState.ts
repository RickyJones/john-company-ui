import { Map, Order, OrderState, Region, RegionName } from "./map";

export class Board {
    players: Player[] = [];
    seaRegions: SeaRegion[] = [];
    chairman: Chairman = new Chairman();
    directorOfTrade: DirectorOfTrade = new DirectorOfTrade();
    managerOfShipping: ManagerOfShipping = new ManagerOfShipping();
    militaryAffairs: MilitaryAffairs = new MilitaryAffairs();
    presidencyOfMadras: Presidency = new PresidencyMadras();
    presidencyOfBengal: Presidency = new PresidencyBengal();
    presidencyOfBombay: Presidency = new PresidencyBombay();

    companyStanding: CompanyStanding = CompanyStanding.Ten;
    companyDebt: number = 0;
    companyBalance: number = 0;

    map: Map
    currentPhase: GamePhase = GamePhase.SET_PLAYERS;
    allFamilyNames: string[]

    constructor(data: object) { 
        if(data === undefined) {
            this.hydrate();
        }
        Object.assign(this, data);
     }

    clone(): Board { return new Board(JSON.parse(JSON.stringify(this))); }

    hydrate() {

        this.seaRegions.push(new SeaRegion(SeaRegionEnum.West));
        this.seaRegions.push(new SeaRegion(SeaRegionEnum.South));
        this.seaRegions.push(new SeaRegion(SeaRegionEnum.East));
        this.map = new Map(
            new Region(RegionName.Punjab,1), // punjab
            new Region(RegionName.Deli, 2), // deli
            new Region(RegionName.Bengal, 3), // bengal
            new Region(RegionName.Bombay, 2), // bombay
            new Region(RegionName.Maratha, 3), // maratha
            new Region(RegionName.Hyderabad, 1), // hyderabad
            new Region(RegionName.Mysore, 2), // mysore
            new Region(RegionName.Madras, 2)  // madras
        );
        this.allFamilyNames = [
            'Jones',
            'Larkins',
            'Higgins'
        ]
    }

    AddPlayer(player: Player){
        this.players.push(player);
    }

    ScenarioSetup(setupFunc: Function){
       // this.chairman.OfficeHolder = this.players[0];
       setupFunc();
    }

    SeventeenTenScenarioSetup(): boolean {
        return true;
    }
}

enum GamePhase {
    SET_PLAYERS,
    SET_SCENARIO,
    LONDON_SEASON,
    FIRMS,
    HIRING,
    CHAIRMAN,
    DIRECTOR_TRADE,
    MGR_SHIPPING,
    MILITARY_AFFAIRS,
    PRESIDENT_BENGAL,
    PRESIDENT_MADRAS,
    PRESIDENT_BOMBAY
}

export class Player {
    family: Family
    availableFamilyPieces: FamilyPiece[] = [];
    availableFunds: number = 0;
    constructor(family: Family){
        this.family = family;
        let maxNumPieces = 20;
        for(let i = 0; i < maxNumPieces; i++) {
            this.availableFamilyPieces.push(new FamilyPiece(family));
        }
    }

    MakeACheck(numDice: number): CheckState | undefined {
        //is a dice always £1?
        if(this.availableFunds < numDice) {
            alert(`Insufficient funds. ${this.availableFunds} / ${numDice}`);
            return;
        }
        this.availableFunds -= numDice;
        let results = [];
        for(let i = 0; i < numDice; i++){
            results.push(this.RollDie());
        }
        return (results.filter(r => r <= 2).length > 0)
        ? CheckState.SUCCESS
        : (results.filter(r => r < 5).length > 0)
            ? CheckState.FAILURE
            : CheckState.CATASTROPHIC;
    }

    RollDie(): number {
        return Math.floor(Math.random() * 6) + 1;
    }
}

enum CheckState
{
    SUCCESS,
    FAILURE,
    CATASTROPHIC
}

export type Family = {
    name: string,
    colour: string
    //player: Player
}


export class SeaRegion {
    Ships: ShipBase[] = [];
    constructor(location: SeaRegionEnum, ){}
}


export class FamilyPiece implements Family {
  name: string;
  colour: string;
  //player: Player;

  constructor(family: Family) {
    //this.player = player;
    this.name = family.name;   // assuming Player has a 'family' property
    this.colour = family.colour; // also required by Family
  }

  GetPlayer = (state: Board) => {
    return state.players.find(x => x.family.name == this.name);
  }
}

//ROLES
export class Chairman {
    OfficeHolder: FamilyPiece | undefined;
    setChairman(player: Player, state: Board) {
        if(this.OfficeHolder != undefined){
            //get current piece
            let currentHolderPiece = this.OfficeHolder;
            //return that peice to the current holder
            this.OfficeHolder.GetPlayer(state).availableFamilyPieces.push(currentHolderPiece);
            //empty the office now the piece has returned
            this.OfficeHolder = undefined;
        }
        //add a piece from the new chairman
        this.OfficeHolder = player.availableFamilyPieces.pop();
    }
    increaseCompanyDebt(board: Board, advance: number){
        board.companyDebt += advance;
        //for each advance, add 5 to the balance
        board.companyBalance += (advance * 5);
    }
    allocateFundsToDirectorOfTrade(board: Board, amount: number){
        board.directorOfTrade.Treasury += amount;
    }
    allocateFundsToManagerOfShipping(board: Board, amount: number){
        board.managerOfShipping.Treasury += amount;
    }
    allocateFundsToPresidency(presidency: Presidency, amount: number) {
        presidency.Treasury += amount;
    }
}

export class DirectorOfTrade {

    OfficeHolder: FamilyPiece | undefined;
    Treasury: number = 0;
    TransfersThisTurn: number = 0;

    setDirectorOfTrade(player: Player, state: Board) {
        if(this.OfficeHolder != undefined){
            //get current piece
            let currentHolderPiece = this.OfficeHolder;
            //return that peice to the current holder
            this.OfficeHolder.GetPlayer(state).availableFamilyPieces.push(currentHolderPiece);
            //empty the office now the piece has returned
            this.OfficeHolder = undefined;
        }
        //add a piece from the new chairman
        this.OfficeHolder = player.availableFamilyPieces.pop();
    }

    resetTransfersThisTurn() {this.TransfersThisTurn = 0;}

    SpecialEnvoy(player: Player, numDice: number, action: SpecialEnvoyAction, order: Order | undefined) {
        if(order == undefined && action != SpecialEnvoyAction.OPEN_CHINA) {
                alert('Invalid request');
                return;
        } else if(order == undefined && action == SpecialEnvoyAction.OPEN_CHINA){
            //open china
        }

        else if(order != undefined && action == SpecialEnvoyAction.OPEN_ORDER) {

            if(order!.status == OrderState.Open){
                alert('Order is already open');
                return;
            }

            if(player.MakeACheck(numDice) == CheckState.SUCCESS) {
                order!.status = OrderState.Open;
            }
            
            return;
        }

    }
    TransferWriter(familyName: string, from: Presidency, to : Presidency) {
        let pieceFromIndex = from.Writers.findIndex(x => x.name == familyName);
        if(pieceFromIndex == -1){
            alert('No writers for this family available to transfer');
            return;
        }

        to.Writers.push(from.Writers.find(x => x.name == familyName)!);
        from.Writers.splice(pieceFromIndex, 1);
        this.TransfersThisTurn++;
    }
    TransferShip(shipToMove: ShipBase, from: SeaRegion, to: SeaRegion) {
        if(shipToMove instanceof CompanyShip){
            let companyShip = from.Ships.find(x => x instanceof CompanyShip);
            if(companyShip == undefined){
                alert('No company ships to move');
                return;
            }
            to.Ships.push(companyShip);
            from.Ships.splice(from.Ships.findIndex(x => x instanceof CompanyShip), 1);
        } else if(shipToMove instanceof ExtraShip){

            let extraShip = from.Ships.find(x => x instanceof ExtraShip);
            if(extraShip == undefined){
                alert('No extra ships to move');
                return;
            }
            to.Ships.push(extraShip);
            from.Ships.splice(from.Ships.findIndex(x => x instanceof ExtraShip), 1);
        } else {
            //normal
             let playerShip = from.Ships.find(x => x instanceof PlayerShip);
            if(playerShip == undefined){
                alert('No player ships to move');
                return;
            }
            to.Ships.push(playerShip);
            from.Ships.splice(from.Ships.findIndex(x => x instanceof PlayerShip), 1);
        }
        this.TransfersThisTurn++;
    }

}

enum SpecialEnvoyAction {
    OPEN_CHINA,
    OPEN_ORDER
}

export class MilitaryAffairs {
    OfficersInTraining: FamilyPiece[] = [];
    OfficeHolder: FamilyPiece | undefined = undefined;
    TransfersThisTurn: number = 0;

    AssignFromOfficersInTraining(officer: FamilyPiece, to: Army){
        let piece = this.OfficersInTraining.pop();
        to.ActivePlayerPieces.push(piece!);
    }

    ArmyTransfer(){

    }
    MoveOfficer(familyName: string, from: Army, to: Army){
        let fromPieceIndex = from.ActivePlayerPieces.findIndex(x => x.name == familyName);
        if(fromPieceIndex == -1){
            alert('No armies for this family to move');
            return;
        }
        let piece = from.ActivePlayerPieces[fromPieceIndex];
        to.ActivePlayerPieces.push(piece);
        from.ActivePlayerPieces.splice(fromPieceIndex, 1);
        this.TransfersThisTurn++;
    }
    MoveRegiment(from: Army, to: Army){
        
        if(from.ActiveRegiments == 0){
            alert('No regiments to move');
            return;
        }
        from.ActiveRegiments--;
        to.ActiveRegiments++;
        this.TransfersThisTurn++;
    }
    ResetTransfers(){
        this.TransfersThisTurn = 0;
    }
}

export class ManagerOfShipping {
    Treasury: number = 0;
    OfficeHolder: FamilyPiece | undefined = undefined;
    setManagerOfShipping(player: Player, state: Board) {
        if(this.OfficeHolder != undefined){
            //get current piece
            let currentHolderPiece = this.OfficeHolder;
            //return that peice to the current holder
            this.OfficeHolder.GetPlayer(state).availableFamilyPieces.push(currentHolderPiece);
            //empty the office now the piece has returned
            this.OfficeHolder = undefined;
        }
        //add a piece from the new chairman
        this.OfficeHolder = player.availableFamilyPieces.pop();
    }
}

export class PresidencyBase implements Presidency{
    Treasury: number = 0;
    President: FamilyPiece | undefined;
    Writers: FamilyPiece[] = [];
    setPresident(player: Player, state: Board): void {
         if(this.President != undefined){
            //get current piece
            let currentHolderPiece = this.President;
            //return that peice to the current holder
            this.President.GetPlayer(state).availableFamilyPieces.push(currentHolderPiece);
            //empty the office now the piece has returned
            this.President = undefined;
        }
        //add a piece from the new chairman
        this.President = player.availableFamilyPieces.pop();
    }
    addWriter(player: Player): void {
        if(player.availableFamilyPieces.length == 0){
            alert('No family pieces');
            return;
        }
        this.Writers.push(player.availableFamilyPieces.pop()!);
    }
}

export class PresidencyBengal extends PresidencyBase {


}
export class PresidencyMadras extends PresidencyBase {


}
export class PresidencyBombay extends PresidencyBase {


}

interface Army {
    AvailableAlliances: object[];
    ActiveAlliances: object[];
    ExhaustedAlliances: object[];
    AvailablePlayerPieces: FamilyPiece[];
    ActivePlayerPieces: FamilyPiece[];
    ExhaustedPlayerPieces: FamilyPiece[];
    Commander: FamilyPiece;
    ActiveRegiments: number;
}

interface Presidency {
    Treasury: number,
    President: FamilyPiece | undefined,
    Writers: FamilyPiece[],
    setPresident(player: Player, state: Board): void;
    addWriter(player: Player): void;
}

export class PlayerShip implements ShipBase {
    SeaRegion: SeaRegionEnum | undefined;
    Health: ShipHealth = ShipHealth.Healthy;
    BuildStatus: ShipBuildStatus = ShipBuildStatus.Unbuilt;
    Player: Player | undefined;
    UpdateHealthStatus(health: ShipHealth) {
        this.Health = health;
    }
}

export class ExtraShip implements ShipBase {
    SeaRegion: SeaRegionEnum | undefined;
    Health: ShipHealth = ShipHealth.Healthy;
    UpdateHealthStatus(health: ShipHealth) {
        this.Health = health;
    }

}

export class CompanyShip implements ShipBase {
    SeaRegion: SeaRegionEnum | undefined;
    Health: ShipHealth = ShipHealth.Healthy; //does not change

}

interface ShipBase {
    SeaRegion: SeaRegionEnum | undefined;
    Health: ShipHealth;
}

enum SeaRegionEnum {
    West,
    South,
    East
}

enum ShipHealth {
    Healthy,
    Damaaged
}

enum ShipBuildStatus {
    Built,
    Unbuilt
}

enum CompanyStanding {
    Fail,
    Four,
    Six,
    Eight,
    Ten,
    Twelve,
    Fourteen,
    Sixteen
}
