export function createTaskCard(task) {
    const dec = task.description ? `
                                    <p class="fw-semibold text-secondary mb-2">
                                    ${task.description}
                                </p>` : "";
    return `                            <div class="task-card card p-3 shadow-sm border">
                       
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <div class="d-flex align-items-center gap-2">
                                        <span class="dot bg-secondary"></span>
                                        <span class="task-id text-uppercase">${task.id}</span>
                                    </div>
    
                                    <div class="task-actions">
                                        <button class="btn btn-sm btn-light edit-btn" title="Edit task">
                                            <i class="fa-solid fa-pen small"></i>
                                        </button>
    
                                        <button class="btn btn-sm btn-light delete-btn text-danger" title="Delete task">
                                            <i class="fa-solid fa-trash-can small"></i>
                                        </button>
                                    </div>
                                </div>
    
                              
                                <h6 class="fw-semibold text-dark mb-2">
                                    ${task.title}
                                </h6>
${dec}
                            
                                <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
                                    <span class="badge priority-badge text-primary bg-info-subtle">
                                        <span class="priority-dot bg-primary"></span>
                                        Low
                                    </span>
                                    <span class="badge priority-badge text-red bg-red ">
                                        <i class="fa-solid fa-triangle-exclamation"></i>
                                        OVERDUE
                                    </span>
                                </div>
    
                             
                                <div class="d-flex align-items-center gap-3 text-muted small pb-3 mb-3 border-bottom">
                                    <div class="d-flex align-items-center gap-1">
                                        <i class="fa-regular fa-clock"></i>
                                        <span>1m ago</span>
                                    </div>
                                </div>
    
                                <div class="d-flex flex-wrap gap-2">
                                <button class="btn btn-sm text-amber-500 bg-amber-50 status-btn" data-status="in-progress">
                                    <i class="fa-solid fa-play"></i> Start
                                </button>
                                
                                <button class="btn btn-sm text-emerald-500 bg-emerald-50  status-btn" data-status="completed">
                                    <i class="fa-solid fa-check"></i> Complete
                                </button>
                                </div>
                            </div>`;
}
//# sourceMappingURL=card.js.map