let white_pawn; let black_pawn;
let white_rook; let black_rook;
let white_bishop; let black_bishop;
let white_queen; let black_queen;

let file = "pieces_1/"

function preload() {
    white_pawn = loadImage(file+"white/pawn.png");
    black_pawn = loadImage(file+"black/pawn.png");

    white_rook = loadImage(file+"white/rook.png");
    black_rook = loadImage(file+"black/rook.png");

    white_knight = loadImage(file+"white/knight.png");
    black_knight = loadImage(file+"black/knight.png");

    white_bishop = loadImage(file+"white/bishop.png");
    black_bishop = loadImage(file+"black/bishop.png");

    white_queen = loadImage(file+"white/queen.png");
    black_queen = loadImage(file+"black/queen.png");

    white_king = loadImage(file+"white/king.png");
    black_king = loadImage(file+"black/king.png");
}

//PAWN
class pawn {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.w = W;
        this.pos = {x: this.x * this.w, y: this.y * this.w};
        this.selected = false;
        this.color = color;
        this.type = "pawn"; 
        this.threat = false;
    }

    show() {
        if (this.color == "white") {
            image(white_pawn, this.pos.x, this.pos.y, W, W);
        }
        else if (this.color == "black") {
            image(black_pawn, this.pos.x, this.pos.y, W, W);
        }
    }

    checkPiece(cell) {
        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y) {
                console.log(pieces[i].x)
                return true;
            } 
        }
    }

    checkAttack(cell) {

        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "white" && pieces[i].color == "black") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "black" && pieces[i].color == "white") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
        }
    }

    chosen(cell) {
        for (let i = 0; i < placeable_cells.length; i++) {
            placeable_cells[i].placeable = false;
            placeable_cells[i].c = placeable_cells[i].og_color;
        }
        placeable_cells = [];

        if (this.threat) {
            console.log("i am threat")
            return;
        }
        
        if (selected_piece === this && cell.x === this.x && cell.y === this.y) {
            selected_piece = null;
            cell.selected = false;
            cell.c = cell.og_color;
            return;
        }
        
        if (cell.x === this.x && cell.y === this.y) {
            selected_piece = this;
            cell.c = color(0, 0, 50, 50);
            this.selected = true;
            
            //WHITE
            if (this.color === "white" && player == 1) {
                if (this.x-1 >= 0) {
                    this.checkAttack(grid[this.x-1][this.y-1]);
                } 
                if (this.x+1 <=7) {
                    this.checkAttack(grid[this.x+1][this.y-1]);
                }

                if (this.y - 1 >= 0 && !this.checkPiece(grid[this.x][this.y-1])) {
                    grid[this.x][this.y - 1].placeable = true;
                    grid[this.x][this.y - 1].c = color(0, 0, 255, 150);
                    placeable_cells.push(grid[this.x][this.y - 1]);
                    
                    if (this.y === 6 && this.y - 2 >= 0 && !this.checkPiece(grid[this.x][this.y-2])) {
                        grid[this.x][this.y - 2].placeable = true;
                        grid[this.x][this.y - 2].c = color(0, 0, 255, 150);
                        placeable_cells.push(grid[this.x][this.y - 2]);
                    }
                }
            }

            //BLACK
            if (this.color === "black" && player == -1) {
                if (this.x-1 >= 0 && this.y + 1 < rows) {
                    this.checkAttack(grid[this.x-1][this.y+1])
                } 
                if (this.x+1 <=7 && this.y + 1 < rows) {
                    this.checkAttack(grid[this.x+1][this.y+1])
                }

                if (this.y + 1 < rows && !this.checkPiece(grid[this.x][this.y+1])) {
                    grid[this.x][this.y + 1].placeable = true;
                    grid[this.x][this.y + 1].c = color(0, 0, 255, 150);
                    placeable_cells.push(grid[this.x][this.y + 1]);

                    if (this.y === 1 && this.y + 2 < rows && !this.checkPiece(grid[this.x][this.y+2])) {
                        grid[this.x][this.y + 2].placeable = true;
                        grid[this.x][this.y + 2].c = color(0, 0, 255, 150);
                        placeable_cells.push(grid[this.x][this.y + 2]);
                    }
                }
            }
        } 
    }
    
    attack(target) {
        console.log("ankraman")

        if (mouseX > target.pos.x && mouseY > target.pos.y && 
            mouseX < target.pos.x + target.w && mouseY < target.pos.y + target.w) {

            for (let i = 0; i < threats.length; i++) {
                for (let j = 0; j < pieces.length; j++) {
                    if (target.x == pieces[j].x && target.y == pieces[j].y) {
                        console.log("target found at: ",pieces[j].x,pieces[j].y,pieces.indexOf(pieces[j]));

                        pieces.splice(j,1)                        
                        break;
                    }
                }
                threats[i].threat = false;
                threats[i].c = threats[i].og_color;
            }
            threats = [];
            console.log("killing the competition now");
            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = target.x;
            this.y = target.y;
            this.pos.x = target.pos.x;
            this.pos.y = target.pos.y;

            this.selected = false;
            selected_piece = null;

            player *= -1;

        }
    }

    place(cell) {
        if (cell.placeable && mouseX > cell.pos.x && mouseY > cell.pos.y && 
            mouseX < cell.pos.x + cell.w && mouseY < cell.pos.y + cell.w) {

            for (let i = 0; i < placeable_cells.length; i++) {
                placeable_cells[i].placeable = false;
                placeable_cells[i].c = placeable_cells[i].og_color;
            }
            placeable_cells = [];

            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = cell.x;
            this.y = cell.y;
            this.pos.x = cell.pos.x;
            this.pos.y = cell.pos.y;

            this.selected = false;
            selected_piece = null;

            player*= -1;
        }
    }

}

//ROOK
class rook {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.w = W;
        this.pos = {x: this.x * this.w, y: this.y * this.w};
        this.selected = false;
        this.color = color;
        this.type = "rook"; 
        this.threat = false;
    }

    show() {
        if (this.color == "white") {
            image(white_rook, this.pos.x, this.pos.y, W, W);
        }
        else if (this.color == "black") {
            image(black_rook, this.pos.x, this.pos.y, W, W);
        }
    }

    checkPiece(cell) {
        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y) {
                console.log(pieces[i].x)
                return true;
            } 
        }
    }

    checkAttack(cell) {

        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "white" && pieces[i].color == "black") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "black" && pieces[i].color == "white") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
        }
    }

    exploreDirection(dx, dy, piece) {
        let cx = piece.x + dx;
        let cy = piece.y + dy;
        while (cx >= 0 && cx < 8 && cy >= 0 && cy < 8) {
            let cell = grid[cx][cy];
            if (piece.checkAttack(cell)) break;
            if (!piece.checkPiece(cell)) {
                cell.placeable = true;
                cell.c = color(0, 0, 255, 150);
                placeable_cells.push(cell);
            } else {
                break;
            }
            cx += dx;
            cy += dy;
        }
    }
    


    chosen(cell) {
        for (let i = 0; i < placeable_cells.length; i++) {
            placeable_cells[i].placeable = false;
            placeable_cells[i].c = placeable_cells[i].og_color;
        }
        placeable_cells = [];
        
        if (this.threat) {
            return;
        }
        
        if (selected_piece === this && cell.x === this.x && cell.y === this.y) {
            selected_piece = null;
            cell.selected = false;
            cell.c = cell.og_color;
            return;
        }
        selected_piece = this;
        cell.c = color(0, 0, 50, 50);
        this.selected = true;
        
        //OnSelect
        if (cell.x === this.x && cell.y === this.y && ((this.color === "white" && player == 1) || (this.color === "black" && player == -1))) {
        

            this.exploreDirection(1, 0, this); // right
            this.exploreDirection(-1, 0, this); // left
            this.exploreDirection(0, 1, this); // down
            this.exploreDirection(0, -1, this); // up
        
        } 
    }
    
    attack(target) {
        console.log("ankraman")

        if (mouseX > target.pos.x && mouseY > target.pos.y && 
            mouseX < target.pos.x + target.w && mouseY < target.pos.y + target.w) {

            for (let i = 0; i < threats.length; i++) {
                for (let j = 0; j < pieces.length; j++) {
                    if (target.x == pieces[j].x && target.y == pieces[j].y) {
                        console.log("target found at: ",pieces[j].x,pieces[j].y,pieces.indexOf(pieces[j]));

                        pieces.splice(j,1)                        
                        break;
                    }
                }
                threats[i].threat = false;
                threats[i].c = threats[i].og_color;
            }
            threats = [];
            console.log("killing the competition now");
            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = target.x;
            this.y = target.y;
            this.pos.x = target.pos.x;
            this.pos.y = target.pos.y;

            this.selected = false;
            selected_piece = null;

            player *= -1;

        }
    }

    place(cell) {
        if (cell.placeable && mouseX > cell.pos.x && mouseY > cell.pos.y && 
            mouseX < cell.pos.x + cell.w && mouseY < cell.pos.y + cell.w) {

            for (let i = 0; i < placeable_cells.length; i++) {
                placeable_cells[i].placeable = false;
                placeable_cells[i].c = placeable_cells[i].og_color;
            }
            placeable_cells = [];

            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = cell.x;
            this.y = cell.y;
            this.pos.x = cell.pos.x;
            this.pos.y = cell.pos.y;

            this.selected = false;
            selected_piece = null;

            player*= -1;
        }
    }

}

//KNIGHT
class knight {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.w = W;
        this.pos = {x: this.x * this.w, y: this.y * this.w};
        this.selected = false;
        this.color = color;
        this.type = "knight"; 
        this.threat = false;
    }

    show() {
        if (this.color == "white") {
            image(white_knight, this.pos.x, this.pos.y, W, W);
        }
        else if (this.color == "black") {
            image(black_knight, this.pos.x, this.pos.y, W, W);
        }
    }

    checkPiece(cell) {
        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y) {
                console.log(pieces[i].x)
                return true;
            } 
        }
    }

    checkAttack(cell) {

        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "white" && pieces[i].color == "black") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "black" && pieces[i].color == "white") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
        }
    }

    chosen(cell) {
        for (let i = 0; i < placeable_cells.length; i++) {
            placeable_cells[i].placeable = false;
            placeable_cells[i].c = placeable_cells[i].og_color;
        }
        placeable_cells = [];
        
        if (this.threat) {
            return;
        }
        
        if (selected_piece === this && cell.x === this.x && cell.y === this.y) {
            selected_piece = null;
            cell.selected = false;
            cell.c = cell.og_color;
            return;
        }
        selected_piece = this;
        cell.c = color(0, 0, 50, 50);
        this.selected = true;
        
        //OnSelect
        if (cell.x === this.x && cell.y === this.y && ((this.color === "white" && player == 1) || (this.color === "black" && player == -1))) {
            
            for (let x = 0; x < grid.length; x++) {
                for (let y = 0; y < grid[x].length; y++) {
                    let condition = (x-this.x)**2 + (y-this.y)**2 
                    if (!this.checkPiece(grid[x][y]) && condition == 2) {
                        grid[x][y].placeable = true;
                        grid[x][y].c = color(0, 0, 255, 150);
                        placeable_cells.push(grid[x][y]);
                    } else if (condition == 5) {
                        this.checkAttack(grid[x][y]);
                    }
                } 
              }
        
        } 
    }
    
    attack(target) {
        console.log("ankraman")

        if (mouseX > target.pos.x && mouseY > target.pos.y && 
            mouseX < target.pos.x + target.w && mouseY < target.pos.y + target.w) {

            for (let i = 0; i < threats.length; i++) {
                for (let j = 0; j < pieces.length; j++) {
                    if (target.x == pieces[j].x && target.y == pieces[j].y) {
                        console.log("target found at: ",pieces[j].x,pieces[j].y,pieces.indexOf(pieces[j]));

                        pieces.splice(j,1)                        
                        break;
                    }
                }
                threats[i].threat = false;
                threats[i].c = threats[i].og_color;
            }
            threats = [];
            console.log("killing the competition now");
            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = target.x;
            this.y = target.y;
            this.pos.x = target.pos.x;
            this.pos.y = target.pos.y;

            this.selected = false;
            selected_piece = null;

            player *= -1;

        }
    }

    place(cell) {
        if (cell.placeable && mouseX > cell.pos.x && mouseY > cell.pos.y && 
            mouseX < cell.pos.x + cell.w && mouseY < cell.pos.y + cell.w) {

            for (let i = 0; i < placeable_cells.length; i++) {
                placeable_cells[i].placeable = false;
                placeable_cells[i].c = placeable_cells[i].og_color;
            }
            placeable_cells = [];

            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = cell.x;
            this.y = cell.y;
            this.pos.x = cell.pos.x;
            this.pos.y = cell.pos.y;

            this.selected = false;
            selected_piece = null;

            player*= -1;
        }
    }

}

//BISHOP
class bishop {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.w = W;
        this.pos = {x: this.x * this.w, y: this.y * this.w};
        this.selected = false;
        this.color = color;
        this.type = "bishop"; 
        this.threat = false;
    }

    show() {
        if (this.color == "white") {
            image(white_bishop, this.pos.x, this.pos.y, W, W);
        }
        else if (this.color == "black") {
            image(black_bishop, this.pos.x, this.pos.y, W, W);
        }
    }

    checkPiece(cell) {
        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y) {
                console.log(pieces[i].x)
                return true;
            } 
        }
    }

    checkAttack(cell) {

        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "white" && pieces[i].color == "black") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "black" && pieces[i].color == "white") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
        }
    }

    exploreDirection(dx, dy, piece) {
        let cx = piece.x + dx;
        let cy = piece.y + dy;
        while (cx >= 0 && cx < 8 && cy >= 0 && cy < 8) {
            let cell = grid[cx][cy];
            if (piece.checkAttack(cell)) break;
            if (!piece.checkPiece(cell)) {
                cell.placeable = true;
                cell.c = color(0, 0, 255, 150);
                placeable_cells.push(cell);
            } else {
                break;
            }
            cx += dx;
            cy += dy;
        }
    }
    


    chosen(cell) {
        for (let i = 0; i < placeable_cells.length; i++) {
            placeable_cells[i].placeable = false;
            placeable_cells[i].c = placeable_cells[i].og_color;
        }
        placeable_cells = [];
        
        if (this.threat) {
            return;
        }
        
        if (selected_piece === this && cell.x === this.x && cell.y === this.y) {
            selected_piece = null;
            cell.selected = false;
            cell.c = cell.og_color;
            return;
        }
        selected_piece = this;
        cell.c = color(0, 0, 50, 50);
        this.selected = true;
        
        //OnSelect
        if (cell.x === this.x && cell.y === this.y && ((this.color === "white" && player == 1) || (this.color === "black" && player == -1))) {

            this.exploreDirection(1, 1, this); 
            this.exploreDirection(-1, -1, this);
            this.exploreDirection(-1, 1, this); 
            this.exploreDirection(1, -1, this); 
        
        } 
    }   
    attack(target) {
        console.log("ankraman")

        if (mouseX > target.pos.x && mouseY > target.pos.y && 
            mouseX < target.pos.x + target.w && mouseY < target.pos.y + target.w) {

            for (let i = 0; i < threats.length; i++) {
                for (let j = 0; j < pieces.length; j++) {
                    if (target.x == pieces[j].x && target.y == pieces[j].y) {
                        console.log("target found at: ",pieces[j].x,pieces[j].y,pieces.indexOf(pieces[j]));

                        pieces.splice(j,1)                        
                        break;
                    }
                }
                threats[i].threat = false;
                threats[i].c = threats[i].og_color;
            }
            threats = [];
            console.log("killing the competition now");
            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = target.x;
            this.y = target.y;
            this.pos.x = target.pos.x;
            this.pos.y = target.pos.y;

            this.selected = false;
            selected_piece = null;

            player *= -1;

        }
    }

    place(cell) {
        if (cell.placeable && mouseX > cell.pos.x && mouseY > cell.pos.y && 
            mouseX < cell.pos.x + cell.w && mouseY < cell.pos.y + cell.w) {

            for (let i = 0; i < placeable_cells.length; i++) {
                placeable_cells[i].placeable = false;
                placeable_cells[i].c = placeable_cells[i].og_color;
            }
            placeable_cells = [];

            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = cell.x;
            this.y = cell.y;
            this.pos.x = cell.pos.x;
            this.pos.y = cell.pos.y;

            this.selected = false;
            selected_piece = null;

            player*= -1;
        }
    }

}

//QUEEN
class queen {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.w = W;
        this.pos = {x: this.x * this.w, y: this.y * this.w};
        this.selected = false;
        this.color = color;
        this.type = "queen"; 
        this.threat = false;
    }

    show() {
        if (this.color == "white") {
            image(white_queen, this.pos.x, this.pos.y, W, W);
        }
        else if (this.color == "black") {
            image(black_queen, this.pos.x, this.pos.y, W, W);
        }
    }

    checkPiece(cell) {
        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y) {
                console.log(pieces[i].x)
                return true;
            } 
        }
    }

    checkAttack(cell) {

        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "white" && pieces[i].color == "black") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "black" && pieces[i].color == "white") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
        }
    }

    exploreDirection(dx, dy, piece) {
        let cx = piece.x + dx;
        let cy = piece.y + dy;
        while (cx >= 0 && cx < 8 && cy >= 0 && cy < 8) {
            let cell = grid[cx][cy];
            if (piece.checkAttack(cell)) break;
            if (!piece.checkPiece(cell)) {
                cell.placeable = true;
                cell.c = color(0, 0, 255, 150);
                placeable_cells.push(cell);
            } else {
                break;
            }
            cx += dx;
            cy += dy;
        }
    }
    


    chosen(cell) {
        for (let i = 0; i < placeable_cells.length; i++) {
            placeable_cells[i].placeable = false;
            placeable_cells[i].c = placeable_cells[i].og_color;
        }
        placeable_cells = [];
        
        if (this.threat) {
            return;
        }
        
        if (selected_piece === this && cell.x === this.x && cell.y === this.y) {
            selected_piece = null;
            cell.selected = false;
            cell.c = cell.og_color;
            return;
        }
        selected_piece = this;
        cell.c = color(0, 0, 50, 50);
        this.selected = true;
        
        //OnSelect
        if (cell.x === this.x && cell.y === this.y && ((this.color === "white" && player == 1) || (this.color === "black" && player == -1))) {

            //m = 1, diagonal
            this.exploreDirection(1, 1, this); 
            this.exploreDirection(-1, -1, this);
            
            //m = -1, diagonal
            this.exploreDirection(-1, 1, this); 
            this.exploreDirection(1, -1, this); 

            this.exploreDirection(1, 0, this); // right
            this.exploreDirection(-1, 0, this); // left
            this.exploreDirection(0, 1, this); // down
            this.exploreDirection(0, -1, this); // up
        
        } 
    }   
    attack(target) {
        console.log("ankraman")

        if (mouseX > target.pos.x && mouseY > target.pos.y && 
            mouseX < target.pos.x + target.w && mouseY < target.pos.y + target.w) {

            for (let i = 0; i < threats.length; i++) {
                for (let j = 0; j < pieces.length; j++) {
                    if (target.x == pieces[j].x && target.y == pieces[j].y) {
                        console.log("target found at: ",pieces[j].x,pieces[j].y,pieces.indexOf(pieces[j]));

                        pieces.splice(j,1)                        
                        break;
                    }
                }
                threats[i].threat = false;
                threats[i].c = threats[i].og_color;
            }
            threats = [];
            console.log("killing the competition now");
            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = target.x;
            this.y = target.y;
            this.pos.x = target.pos.x;
            this.pos.y = target.pos.y;

            this.selected = false;
            selected_piece = null;

            player *= -1;

        }
    }

    place(cell) {
        if (cell.placeable && mouseX > cell.pos.x && mouseY > cell.pos.y && 
            mouseX < cell.pos.x + cell.w && mouseY < cell.pos.y + cell.w) {

            for (let i = 0; i < placeable_cells.length; i++) {
                placeable_cells[i].placeable = false;
                placeable_cells[i].c = placeable_cells[i].og_color;
            }
            placeable_cells = [];

            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = cell.x;
            this.y = cell.y;
            this.pos.x = cell.pos.x;
            this.pos.y = cell.pos.y;

            this.selected = false;
            selected_piece = null;

            player*= -1;
        }
    }

}

//KING
class king {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.w = W;
        this.pos = {x: this.x * this.w, y: this.y * this.w};
        this.selected = false;
        this.color = color;
        this.type = "king"; 
        this.threat = false;
    }

    show() {
        if (this.color == "white") {
            image(white_king, this.pos.x, this.pos.y, W, W);
        }
        else if (this.color == "black") {
            image(black_king, this.pos.x, this.pos.y, W, W);
        }
    }

    checkPiece(cell) {
        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y) {
                console.log(pieces[i].x)
                return true;
            } 
        }
    }

    checkAttack(cell) {

        for (let i = 0;i < pieces.length; i++) {
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "white" && pieces[i].color == "black") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
            if (pieces[i].x == cell.x && pieces[i].y == cell.y && this.color == "black" && pieces[i].color == "white") {
                grid[cell.x][cell.y].c = color(180,60,50,150);
                pieces[i].threat = true;
                threats.push(pieces[i]);
                return true;
            }
        }
    }

    chosen(cell) {
        for (let i = 0; i < placeable_cells.length; i++) {
            placeable_cells[i].placeable = false;
            placeable_cells[i].c = placeable_cells[i].og_color;
        }
        placeable_cells = [];
        
        if (this.threat) {
            return;
        }
        
        if (selected_piece === this && cell.x === this.x && cell.y === this.y) {
            selected_piece = null;
            cell.selected = false;
            cell.c = cell.og_color;
            return;
        }
        selected_piece = this;
        cell.c = color(0, 0, 50, 50);
        this.selected = true;
        
        //OnSelect
        if (cell.x === this.x && cell.y === this.y && ((this.color === "white" && player == 1) || (this.color === "black" && player == -1))) {
            
            for (let x = 0; x < grid.length; x++) {
                for (let y = 0; y < grid[x].length; y++) {
                    let condition = (x-this.x)**2 + (y-this.y)**2 
                    if (!this.checkPiece(grid[x][y]) && (condition == 1 || condition == 2)) {
                        grid[x][y].placeable = true;
                        grid[x][y].c = color(0, 0, 255, 150);
                        placeable_cells.push(grid[x][y]);
                    } else if (condition == 1 || condition == 2) {
                        this.checkAttack(grid[x][y]);
                    }
                } 
              }
        
        } 
    }
    
    attack(target) {
        console.log("ankraman")

        if (mouseX > target.pos.x && mouseY > target.pos.y && 
            mouseX < target.pos.x + target.w && mouseY < target.pos.y + target.w) {

            for (let i = 0; i < threats.length; i++) {
                for (let j = 0; j < pieces.length; j++) {
                    if (target.x == pieces[j].x && target.y == pieces[j].y) {
                        console.log("target found at: ",pieces[j].x,pieces[j].y,pieces.indexOf(pieces[j]));

                        pieces.splice(j,1)                        
                        break;
                    }
                }
                threats[i].threat = false;
                threats[i].c = threats[i].og_color;
            }
            threats = [];
            console.log("killing the competition now");
            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = target.x;
            this.y = target.y;
            this.pos.x = target.pos.x;
            this.pos.y = target.pos.y;

            this.selected = false;
            selected_piece = null;

            player *= -1;

        }
    }

    place(cell) {
        if (cell.placeable && mouseX > cell.pos.x && mouseY > cell.pos.y && 
            mouseX < cell.pos.x + cell.w && mouseY < cell.pos.y + cell.w) {

            for (let i = 0; i < placeable_cells.length; i++) {
                placeable_cells[i].placeable = false;
                placeable_cells[i].c = placeable_cells[i].og_color;
            }
            placeable_cells = [];

            selected_cell.selected = false;
            selected_cell.c = selected_cell.og_color;

            this.x = cell.x;
            this.y = cell.y;
            this.pos.x = cell.pos.x;
            this.pos.y = cell.pos.y;

            this.selected = false;
            selected_piece = null;

            player*= -1;
        }
    }

}

