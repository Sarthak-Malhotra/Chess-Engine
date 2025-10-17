let rows = 8;
let cols = 8;
let W = 50;   
let colorPicker;

let player = 1;
let grid = [];

let pieces = [new rook(0,7,"white"), new rook(7,7,"white"),new rook(7,0,"black") ,new rook(0,0,"black"),
              new knight(6,0,"black"), new knight(1,0,"black"),new knight(1,7,"white"), new knight(6,7,"white"),
              new bishop(2,7,"white"), new bishop(5,7,"white"), new bishop(2,0,"black"), new bishop(5,0,"black"), 
              new queen(3,7,"white"), new queen(3,0,"black"), new king(4,7,"white"), new king(4,0,"black")];
let threats = [];
let placeable_cells = []; 
let possible_white = [];
let arrows = [];

let selected_cell = null;
let selected_piece = null;

class cell {
  constructor(x, y, w) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.pos = {x: this.x * this.w, y: this.y * this.w};
    this.c = color(255, 255, 255);
    this.og_color = this.c;
    this.selected = false;
    this.placeable = false;
  }

  show() {
    fill(this.c);
    rect(this.pos.x, this.pos.y, this.w, this.w);
    //text([this.x,this.y],this.pos.x,this.pos.y+10)

    if (mouseX > this.pos.x && mouseY > this.pos.y && mouseX < this.pos.x + this.w && mouseY < this.pos.y + this.w) {
      fill(5, 15, 50, 150);
      ellipse(this.pos.x+this.w/2,this.pos.y+this.w/2,20,20);
      fill(this.placeable ? color(0, 0, 255, 150) : this.c);
      
    } else {fill(this.placeable ? color(0, 0, 255, 150) : this.c);}
    
  }
  
  select() {
    let isMouseOver = mouseX > this.pos.x && mouseY > this.pos.y && mouseX < this.pos.x + this.w && mouseY < this.pos.y + this.w;
    if (isMouseOver) {
      if (selected_cell && selected_cell !== this) {
        if (!selected_cell.placeable) {
          selected_cell.c = selected_cell.og_color;
        }
        selected_cell.selected = false;
      }
      this.selected = true;
      selected_cell = this;
      if (!this.placeable) {
        this.c = color(5, 15, 50, 150);
      }
      return true;
    }
    return false;
  }
}

class arrow {
  constructor(x, y, currX, currY) {
    this.x = x;
    this.y = y;
    this.currX = currX;
    this.currY = currY;
    this.pos = { x: this.x * W + W / 2, y: this.y * W + W / 2 };
  }

  show() {
    stroke(35, 150, 24, 150);
    strokeWeight(W/7);
    line(this.x, this.y, floor(this.currX / W) * W + W / 2, floor(this.currY / W) * W + W / 2);

    let angle = atan2(this.currY - this.y, this.currX - this.x);

    push();
    translate(floor(this.currX / W) * W + W / 2, floor(this.currY / W) * W + W / 2);
    rotate(angle);
 
    // Arrowhead
    let arrowLength = W/4; 
    let arrowAngle = PI/6; 

    line(0, 0, -arrowLength * cos(arrowAngle), -arrowLength * sin(arrowAngle)); // Left line
    line(0, 0, -arrowLength * cos(arrowAngle), arrowLength * sin(arrowAngle)); // Right line

    pop();
    stroke(0);
    strokeWeight(1.5);
  }
}

function setup() {
  let canvas = createCanvas(W*rows, W*cols);
  canvas.elt.oncontextmenu = () => false; //right click = false

  colorPicker = createColorPicker();
  colorPicker.position(0,height);
  colorPicker.value("#32684b");
  console.log(colorPicker.value())

  for (let x = 0; x < rows; x++) {
    grid[x] = [];
    for (let y = 0; y < cols; y++) {
      //let cellColor = (x + y) % 2 === 0 ? color(255, 255, 255, 50) : color(52, 102, 72);
      let cellColor = (x + y) % 2 === 0 ? color(255, 255, 255, 50) : colorPicker.value();
      let newCell = new cell(x, y, W);
      newCell.c = cellColor; 
      newCell.og_color = cellColor;
      grid[x].push(newCell);
    }
  }
  
  for (let i = 0; i < 8; i++) {
    pieces.push(new pawn(i, 6, "white")); 
    pieces.push(new pawn(i, 1, "black")); 
  }
  
  colorPicker.changed(() => {
    for (let x = 0; x < rows; x++) {
      for (let y = 0; y < cols; y++) {
        if (!((x+y)%2 == 0)) {
          let temp = colorPicker.value();
          grid[x][y].og_color = temp;
        }
      } 
    }
  });
}

function draw() {
  background(220);
  for (let x = 0; x < grid.length; x++) {
    for (let y = 0; y < grid[x].length; y++) {
      grid[x][y].show();
    } 
  }
  
  let loc = [0, "a" ,"b" ,"c" ,"d", "e", "f", "g", "h"]
  textStyle(BOLD);
  textFont('Verdana');
  for (let i = 8; i > 0; i--) {
    noStroke();
    fill(i % 2 == 0 ? colorPicker.value() : color(255, 255, 255));
    //fill(0)
    text(loc[i],i*W -10,height-5);
    fill(i % 2 == 0 ? color(255, 255, 255) : colorPicker.value());
    //fill(0)
    text(i,0,i*W - W + 10);
  }
  fill(0)
  stroke(1)
  strokeWeight(1.5)

  for (let i = 0; i < pieces.length; i++) {
    pieces[i].show();
  }

  for (let i = 0; i < arrows.length; i++) {
    arrows[i].show();
  }

}

function check() {
  
}

function mouseClicked() {
  if (mouseButton !== RIGHT) {
    arrows = []; // Clear arrows when left mouse button is clicked
  }

  for (let x = 0; x < grid.length; x++) {
    for (let y = 0; y < grid[x].length; y++) {
      grid[x][y].c = grid[x][y].og_color;
      grid[x][y].select();
    } 
  }
  console.log("cells selected at: " + [selected_cell.x,selected_cell.y])

  if (selected_cell) {
    let piece_found = false;
    for (let i = 0; i < pieces.length; i++) {
      if (pieces[i].x === selected_cell.x && pieces[i].y === selected_cell.y) {
        piece_found = true;
        pieces[i].chosen(selected_cell);
      }
    }
    
    //killing
    console.log("threats: " , threats.length)
    //console.log(selected_cell.x)
    for (let i = 0; i < threats.length; i++) {
      if (selected_cell.x == threats[i].x && selected_cell.y == threats[i].y) {
        selected_piece.attack(threats[i]);
        break;
      }
    }

    if (!piece_found) {
      //console.log("selected_piece: " + [selected_piece.x,selected_piece.y])

      for (let i = 0; i < placeable_cells.length; i++) {
        if (selected_cell.x === placeable_cells[i].x && selected_cell.y === placeable_cells[i].y) {
          selected_piece.place(selected_cell);
          break;
        }
      }
        //clear placable items 
        selected_piece = null;
        for (let i = 0; i < placeable_cells.length; i++) {
          placeable_cells[i].placeable = false;
          placeable_cells[i].c = placeable_cells[i].og_color;
        }
        placeable_cells = [];

        //clear threats
        for (let i = 0; i < threats.length; i++) {
          threats[i].threat = false;
          threats[i].c = threats[i].og_color;
        }
        threats = [];
    }
  }

  console.log("pieces: " + pieces.length);
}

function cellPosition(x,y) {
  return {"x": floor(x/W) , "y": floor(y/W) };
}

let pre_loc;
function mousePressed() {
  if (mouseButton != RIGHT) {
    arrows = [];
    pre_loc = null
  } else {
  pre_loc = {"x": floor(mouseX/W), "y": floor(mouseY/W)};
  }
}

function mouseReleased() {
  let temp = {"x": mouseX, "y": mouseY};
  if (pre_loc != null) {
    arrows.push(new arrow(pre_loc.x * W + W / 2, pre_loc.y * W + W / 2, temp.x, temp.y));
  }
}
